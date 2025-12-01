import { useState, useEffect } from 'react';
import { User, Project, Layer } from './types';
import { getCurrentUser, setCurrentUser, logout } from './lib/auth';
import { mockProjects, mockUsers } from './lib/mockData'; // TODO: Replace with API calls
import { LoginPage } from './components/LoginPage';
import { DashboardLayout } from './components/DashboardLayout';
import { ProjectList } from './components/ProjectList';
import { ProjectDetail } from './components/ProjectDetail';
import { KanbanBoard } from './components/KanbanBoard';
import { Toaster } from './components/ui/sonner';

type View = 'projects' | 'kanban' | 'project-detail';

export default function App() {
  // State Management
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>(mockProjects); // TODO: Initial [] and API call
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentView, setCurrentView] = useState<View>('projects');

  // Load current user on mount
  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUserState(user);
  }, []);

  /**
   * Login Handler
   * TODO: For backend integration, wrap with try/catch
   */
  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentUserState(user);
  };

  /**
   * Logout Handler
   * TODO: For backend integration, add API call
   */
  const handleLogout = () => {
    logout();
    setCurrentUserState(null);
    setSelectedProject(null);
    setCurrentView('projects');
  };

  /**
   * Create Project Handler
   * TODO: Replace with API call (see lib/apiClient.ts)
   * 
   * Example:
   * const handleProjectCreate = async (projectData) => {
   *   try {
   *     const newProject = await createProject(projectData);
   *     setProjects([...projects, newProject]);
   *     toast.success('Project created');
   *   } catch (error) {
   *     toast.error('Failed to create project');
   *   }
   * };
   */
  const handleProjectCreate = (newProject: Project) => {
    setProjects([...projects, newProject]);
  };

  /**
   * Create Layer Handler
   * TODO: Replace with API call
   */
  const handleLayerCreate = (projectId: string, newLayer: Layer) => {
    setProjects(projects.map(p => {
      if (p.id === projectId) {
        const updatedProject = {
          ...p,
          layers: [...p.layers, newLayer]
        };
        if (selectedProject?.id === projectId) {
          setSelectedProject(updatedProject);
        }
        return updatedProject;
      }
      return p;
    }));
  };

  /**
   * Update Layer Handler
   * TODO: Replace with API call
   */
  const handleLayerUpdate = (projectId: string, updatedLayer: Layer) => {
    setProjects(projects.map(p => {
      if (p.id === projectId) {
        // Find the old layer to check for status changes
        const oldLayer = p.layers.find(l => l.id === updatedLayer.id);
        const wasApproved = oldLayer?.status === 'approved';
        const isNowApproved = updatedLayer.status === 'approved';
        const wasRejected = wasApproved && !isNowApproved;
        
        console.log('Layer Update Debug:', {
          layerId: updatedLayer.id,
          oldStatus: oldLayer?.status,
          newStatus: updatedLayer.status,
          wasApproved,
          isNowApproved,
          wasRejected
        });
        
        const updatedProject = {
          ...p,
          layers: p.layers.map(l => l.id === updatedLayer.id ? updatedLayer : l)
        };
        
        // Check if we need to unlock dependent layers when a layer is approved
        if (isNowApproved && !wasApproved) {
          console.log('Unlocking dependent layers');
          updatedProject.layers = updatedProject.layers.map(l => {
            if (l.dependsOn === updatedLayer.id && l.status === 'locked') {
              console.log('Unlocking layer:', l.id);
              return { ...l, status: 'in-progress' as const };
            }
            return l;
          });
        }
        
        // Check if we need to re-lock dependent layers when a previously approved layer is rejected/reverted
        if (wasRejected) {
          console.log('Re-locking dependent layers');
          updatedProject.layers = updatedProject.layers.map(l => {
            // Lock layers that depend on this layer, unless they are already approved
            if (l.dependsOn === updatedLayer.id && l.status !== 'approved') {
              console.log('Locking layer:', l.id, 'current status:', l.status);
              return { ...l, status: 'locked' as const };
            }
            return l;
          });
        }
        
        // Check if we need to lock the layer if its dependency is not approved
        if (updatedLayer.dependsOn) {
          const dependencyLayer = updatedProject.layers.find(l => l.id === updatedLayer.dependsOn);
          if (dependencyLayer && dependencyLayer.status !== 'approved' && updatedLayer.status !== 'locked') {
            console.log('Locking layer because dependency not approved');
            updatedProject.layers = updatedProject.layers.map(l => 
              l.id === updatedLayer.id ? { ...l, status: 'locked' as const } : l
            );
          }
        }
        
        // If dependency was removed and layer was locked, unlock it
        if (!updatedLayer.dependsOn && updatedLayer.status === 'locked') {
          console.log('Unlocking layer because dependency removed');
          updatedProject.layers = updatedProject.layers.map(l => 
            l.id === updatedLayer.id ? { ...l, status: 'in-progress' as const } : l
          );
        }
        
        if (selectedProject?.id === projectId) {
          setSelectedProject(updatedProject);
        }
        return updatedProject;
      }
      return p;
    }));
  };

  /**
   * Update Project Handler
   * TODO: Replace with API call
   */
  const handleProjectUpdate = (updatedProject: Project) => {
    setProjects(projects.map(p => 
      p.id === updatedProject.id ? updatedProject : p
    ));
    if (selectedProject?.id === updatedProject.id) {
      setSelectedProject(updatedProject);
    }
  };

  /**
   * Select Project Handler
   * TODO: Replace with API call
   */
  const handleProjectSelect = (project: Project) => {
    // Get the updated project from state
    const updatedProject = projects.find(p => p.id === project.id) || project;
    setSelectedProject(updatedProject);
    setCurrentView('project-detail');
  };

  /**
   * Layer Click Handler
   * TODO: Replace with API call
   */
  const handleLayerClick = (project: Project, layer: Layer) => {
    const updatedProject = projects.find(p => p.id === project.id) || project;
    setSelectedProject(updatedProject);
    setCurrentView('project-detail');
  };

  /**
   * Back to Projects Handler
   */
  const handleBackToProjects = () => {
    setSelectedProject(null);
    setCurrentView('projects');
  };

  if (!currentUser) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  // Filter projects based on user role
  const visibleProjects = currentUser.role === 'supervisor' 
    ? projects 
    : projects.filter(p => p.assignedDesigners.includes(currentUser.id));

  return (
    <>
      <DashboardLayout 
        user={currentUser} 
        onLogout={handleLogout}
        currentView={currentView}
        onViewChange={setCurrentView}
      >
        {currentView === 'project-detail' && selectedProject ? (
          <ProjectDetail
            project={selectedProject}
            user={currentUser}
            users={mockUsers}
            onBack={handleBackToProjects}
            onLayerCreate={handleLayerCreate}
            onLayerUpdate={handleLayerUpdate}
            onProjectUpdate={handleProjectUpdate}
          />
        ) : currentView === 'kanban' ? (
          <KanbanBoard
            projects={visibleProjects}
            user={currentUser}
            onLayerClick={handleLayerClick}
          />
        ) : (
          <ProjectList
            projects={visibleProjects}
            user={currentUser}
            users={mockUsers}
            onProjectSelect={handleProjectSelect}
            onProjectCreate={handleProjectCreate}
          />
        )}
      </DashboardLayout>
      <Toaster />
    </>
  );
}