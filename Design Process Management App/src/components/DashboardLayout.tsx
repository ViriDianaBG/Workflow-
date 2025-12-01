import { ReactNode } from 'react';
import { User } from '../types';
import { Button } from './ui/button';
import { LogOut, FolderKanban, User as UserIcon, LayoutGrid, KanbanSquare } from 'lucide-react';

interface DashboardLayoutProps {
  user: User;
  children: ReactNode;
  onLogout: () => void;
  currentView?: 'projects' | 'kanban' | 'project-detail';
  onViewChange?: (view: 'projects' | 'kanban') => void;
}

export function DashboardLayout({ user, children, onLogout, currentView, onViewChange }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <FolderKanban className="h-6 w-6 text-neutral-900" />
              <div>
                <h1 className="text-neutral-900">Design Process Management</h1>
                <p className="text-sm text-neutral-500">Industrial Design Quality Assurance</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {onViewChange && currentView !== 'project-detail' && (
                <div className="flex items-center gap-2 px-1 py-1 bg-neutral-100 rounded-lg">
                  <Button
                    variant={currentView === 'projects' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => onViewChange('projects')}
                    className={currentView === 'projects' ? 'bg-[#001E50] hover:bg-[#001E50]/90' : ''}
                  >
                    <LayoutGrid className="h-4 w-4 mr-2" />
                    Projects
                  </Button>
                  <Button
                    variant={currentView === 'kanban' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => onViewChange('kanban')}
                    className={currentView === 'kanban' ? 'bg-[#001E50] hover:bg-[#001E50]/90' : ''}
                  >
                    <KanbanSquare className="h-4 w-4 mr-2" />
                    My Tasks
                  </Button>
                </div>
              )}
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-neutral-100 rounded-md">
                <UserIcon className="h-4 w-4 text-neutral-600" />
                <div className="text-sm">
                  <p className="text-neutral-900">{user.name}</p>
                  <p className="text-xs text-neutral-500 capitalize">{user.role}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
