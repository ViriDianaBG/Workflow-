import { useState, useEffect } from 'react';
import { Project, User, Layer } from '../types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Plus, Lock, CheckCircle2, Clock, FileText, Upload } from 'lucide-react';
import { CreateLayerDialog } from './CreateLayerDialog';
import { LayerDetail } from './LayerDetail';
import { EditProjectDialog } from './EditProjectDialog';
import { toast } from 'sonner@2.0.3';
import { Settings } from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  user: User;
  users: User[];
  onBack: () => void;
  onLayerCreate: (projectId: string, layer: Layer) => void;
  onLayerUpdate: (projectId: string, layer: Layer) => void;
  onProjectUpdate: (project: Project) => void;
}

export function ProjectDetail({ project, user, users, onBack, onLayerCreate, onLayerUpdate, onProjectUpdate }: ProjectDetailProps) {
  const [isCreateLayerOpen, setIsCreateLayerOpen] = useState(false);
  const [selectedLayer, setSelectedLayer] = useState<Layer | null>(null);
  const [isEditProjectOpen, setIsEditProjectOpen] = useState(false);

  // Update selectedLayer when the project changes
  useEffect(() => {
    if (selectedLayer) {
      const updatedLayer = project.layers.find(l => l.id === selectedLayer.id);
      if (updatedLayer) {
        console.log('Updating selected layer from project:', {
          oldStatus: selectedLayer.status,
          newStatus: updatedLayer.status
        });
        setSelectedLayer(updatedLayer);
      }
    }
  }, [project]);

  const getLayerStatusIcon = (status: Layer['status']) => {
    switch (status) {
      case 'locked':
        return <Lock className="h-4 w-4 text-neutral-400" />;
      case 'in-progress':
        return <Clock className="h-4 w-4 text-blue-500" />;
      case 'in-review':
        return <Upload className="h-4 w-4 text-amber-500" />;
      case 'approved':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
    }
  };

  const getLayerStatusLabel = (status: Layer['status']) => {
    const labels: Record<Layer['status'], string> = {
      locked: 'Locked',
      'in-progress': 'Draft',
      'in-review': 'In Review',
      approved: 'Approved'
    };
    return labels[status];
  };

  const getLayerStatusVariant = (status: Layer['status']): 'default' | 'secondary' | 'outline' | 'destructive' => {
    const variants: Record<Layer['status'], 'default' | 'secondary' | 'outline' | 'destructive'> = {
      locked: 'outline',
      'in-progress': 'default',
      'in-review': 'secondary',
      approved: 'secondary'
    };
    return variants[status];
  };

  if (selectedLayer) {
    return (
      <LayerDetail
        layer={selectedLayer}
        project={project}
        user={user}
        users={users}
        onBack={() => setSelectedLayer(null)}
        onLayerUpdate={(layer) => {
          onLayerUpdate(project.id, layer);
        }}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Projects
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-neutral-900">{project.name}</h2>
            <p className="text-neutral-600 mt-2">{project.description}</p>
            <div className="flex items-center space-x-4 mt-4 text-sm text-neutral-500">
              <span>Created: {new Date(project.createdAt).toLocaleDateString('en-US')}</span>
              <span>•</span>
              <span>{project.layers.length} Layers</span>
              {project.deadline && (
                <>
                  <span>•</span>
                  <span>Deadline: {new Date(project.deadline).toLocaleDateString('en-US')}</span>
                </>
              )}
            </div>
          </div>
          {user.role === 'supervisor' && (
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setIsEditProjectOpen(true)}>
                <Settings className="h-4 w-4 mr-2" />
                Edit Project
              </Button>
              <Button onClick={() => setIsCreateLayerOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />
                New Layer
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-neutral-900">Project Layers</h3>
        
        {project.layers.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-neutral-500">
                No layers available. {user.role === 'supervisor' ? 'Create the first layer.' : 'Wait for layers from supervisor.'}
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {project.layers
              .sort((a, b) => a.order - b.order)
              .map((layer, index) => (
                <Card 
                  key={layer.id} 
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedLayer(layer)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3 flex-1">
                        <div className="mt-1 flex items-center justify-center w-6 h-6 rounded-full bg-neutral-100 text-sm text-neutral-600">
                          {layer.order}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <CardTitle className="text-base">{layer.name}</CardTitle>
                            <Badge variant={getLayerStatusVariant(layer.status)}>
                              <span className="flex items-center space-x-1">
                                {getLayerStatusIcon(layer.status)}
                                <span>{getLayerStatusLabel(layer.status)}</span>
                              </span>
                            </Badge>
                          </div>
                          <CardDescription className="mt-1.5">
                            {layer.description}
                          </CardDescription>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-6 text-sm">
                      {layer.requirementsFile && (
                        <div className="flex items-center space-x-2 text-neutral-600">
                          <FileText className="h-4 w-4" />
                          <span>{layer.requirementsFile.name}</span>
                        </div>
                      )}
                      <div className="text-neutral-600">
                        <span>{layer.designs.length} Design{layer.designs.length !== 1 ? 's' : ''}</span>
                      </div>
                      {layer.dependsOn && (
                        <div className="text-neutral-500 text-xs">
                          Depends on Layer {project.layers.find(l => l.id === layer.dependsOn)?.order}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        )}
      </div>

      {user.role === 'supervisor' && (
        <>
          <CreateLayerDialog
            open={isCreateLayerOpen}
            onOpenChange={setIsCreateLayerOpen}
            onCreate={(layer) => onLayerCreate(project.id, layer)}
            projectId={project.id}
            existingLayers={project.layers}
          />
          <EditProjectDialog
            open={isEditProjectOpen}
            onOpenChange={setIsEditProjectOpen}
            project={project}
            designers={users.filter(u => u.role === 'designer')}
            onUpdate={(updates) => {
              onProjectUpdate({ ...project, ...updates });
              toast.success('Project settings updated');
            }}
          />
        </>
      )}
    </div>
  );
}
