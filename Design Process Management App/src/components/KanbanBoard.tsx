import { useState, useMemo } from 'react';
import { User, Project, Layer } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Clock, AlertCircle, CheckCircle2, Lock, FileText, Calendar } from 'lucide-react';
import { format, differenceInDays, isPast, parseISO } from 'date-fns';

interface KanbanBoardProps {
  projects: Project[];
  user: User;
  onLayerClick?: (project: Project, layer: Layer) => void;
}

interface KanbanTask {
  layer: Layer;
  project: Project;
  daysUntilDeadline: number;
  isOverdue: boolean;
}

export function KanbanBoard({ projects, user, onLayerClick }: KanbanBoardProps) {
  const [selectedProjectFilter, setSelectedProjectFilter] = useState<string>('all');

  // Get all layers assigned to the current user or requiring supervisor approval
  const userTasks = useMemo(() => {
    const tasks: KanbanTask[] = [];
    
    projects.forEach(project => {
      project.layers.forEach(layer => {
        // Include layers assigned to the user
        const isAssignedToUser = layer.assignedTo === user.id;
        
        // Include layers requiring supervisor approval
        const requiresSupervisorApproval = user.role === 'supervisor' && 
          layer.status === 'in-review' && 
          layer.designs.some(d => d.status === 'in-review');
        
        if (isAssignedToUser || requiresSupervisorApproval) {
          const deadline = layer.deadline ? parseISO(layer.deadline) : null;
          const daysUntilDeadline = deadline ? differenceInDays(deadline, new Date()) : 999;
          const isOverdue = deadline ? isPast(deadline) && layer.status !== 'approved' : false;
          
          tasks.push({
            layer,
            project,
            daysUntilDeadline,
            isOverdue
          });
        }
      });
    });
    
    return tasks;
  }, [projects, user.id, user.role]);

  // Filter tasks by selected project
  const filteredTasks = useMemo(() => {
    if (selectedProjectFilter === 'all') {
      return userTasks;
    }
    return userTasks.filter(task => task.project.id === selectedProjectFilter);
  }, [userTasks, selectedProjectFilter]);

  // Organize tasks by status
  const tasksByStatus = useMemo(() => {
    return {
      locked: filteredTasks.filter(t => t.layer.status === 'locked'),
      inProgress: filteredTasks.filter(t => t.layer.status === 'in-progress'),
      inReview: filteredTasks.filter(t => t.layer.status === 'in-review'),
      approved: filteredTasks.filter(t => t.layer.status === 'approved')
    };
  }, [filteredTasks]);

  const getPriorityColor = (priority?: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  const getDeadlineColor = (daysUntilDeadline: number, isOverdue: boolean) => {
    if (isOverdue) return 'text-red-600';
    if (daysUntilDeadline <= 3) return 'text-red-600';
    if (daysUntilDeadline <= 7) return 'text-yellow-600';
    return 'text-neutral-600';
  };

  const renderTask = (task: KanbanTask) => {
    const { layer, project, daysUntilDeadline, isOverdue } = task;
    const requiresApproval = user.role === 'supervisor' && 
      layer.status === 'in-review' && 
      layer.designs.some(d => d.status === 'in-review');
    
    return (
      <Card
        key={layer.id}
        className={`mb-3 cursor-pointer hover:shadow-md transition-shadow ${requiresApproval ? 'border-orange-300 bg-orange-50/30' : ''}`}
        onClick={() => onLayerClick?.(project, layer)}
      >
        <CardContent className="p-4">
          <div className="space-y-2">
            {requiresApproval && (
              <Badge variant="outline" className="bg-orange-100 text-orange-700 border-orange-300 text-xs mb-1">
                <AlertCircle className="h-3 w-3 mr-1" />
                Requires Your Approval
              </Badge>
            )}
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-neutral-500 truncate">{project.name}</p>
                <h4 className="text-neutral-900 truncate">{layer.name}</h4>
              </div>
              {layer.priority && (
                <Badge
                  variant="outline"
                  className={`text-xs ${getPriorityColor(layer.priority)} shrink-0`}
                >
                  {layer.priority.toUpperCase()}
                </Badge>
              )}
            </div>

            {layer.description && (
              <p className="text-sm text-neutral-600 line-clamp-2">
                {layer.description}
              </p>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
              <div className="flex items-center gap-4 text-xs text-neutral-500">
                {layer.requirementsFile && (
                  <div className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    <span>Requirements</span>
                  </div>
                )}
                {layer.designs.length > 0 && (
                  <div className="flex items-center gap-1">
                    <span>{layer.designs.length} version{layer.designs.length !== 1 ? 's' : ''}</span>
                  </div>
                )}
              </div>

              {layer.deadline && (
                <div className={`flex items-center gap-1 text-xs ${getDeadlineColor(daysUntilDeadline, isOverdue)}`}>
                  <Calendar className="h-3 w-3" />
                  {isOverdue ? (
                    <span>Overdue</span>
                  ) : daysUntilDeadline === 0 ? (
                    <span>Today</span>
                  ) : daysUntilDeadline === 1 ? (
                    <span>Tomorrow</span>
                  ) : daysUntilDeadline <= 7 ? (
                    <span>{daysUntilDeadline}d left</span>
                  ) : (
                    <span>{format(parseISO(layer.deadline), 'MMM d')}</span>
                  )}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderColumn = (
    title: string,
    tasks: KanbanTask[],
    icon: React.ReactNode,
    emptyMessage: string
  ) => {
    return (
      <div className="flex-1 min-w-[280px]">
        <Card className="h-full">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              {icon}
              <CardTitle className="text-sm">{title}</CardTitle>
              <Badge variant="secondary" className="ml-auto">
                {tasks.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3">
              {tasks.length > 0 ? (
                tasks
                  .sort((a, b) => {
                    // Sort by deadline, then priority
                    if (a.isOverdue !== b.isOverdue) return a.isOverdue ? -1 : 1;
                    if (a.daysUntilDeadline !== b.daysUntilDeadline) {
                      return a.daysUntilDeadline - b.daysUntilDeadline;
                    }
                    const priorityOrder = { high: 0, medium: 1, low: 2 };
                    const aPriority = priorityOrder[a.layer.priority || 'low'];
                    const bPriority = priorityOrder[b.layer.priority || 'low'];
                    return aPriority - bPriority;
                  })
                  .map(task => renderTask(task))
              ) : (
                <div className="text-center py-8 text-sm text-neutral-500">
                  {emptyMessage}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl text-neutral-900">My Tasks</h2>
          <p className="text-sm text-neutral-500 mt-1">
            Track your design assignments and deadlines
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm text-neutral-600">Filter by Project:</label>
            <Select value={selectedProjectFilter} onValueChange={setSelectedProjectFilter}>
              <SelectTrigger className="w-[250px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects ({userTasks.length} tasks)</SelectItem>
                {projects
                  .filter(p => userTasks.some(t => t.project.id === p.id))
                  .map(project => {
                    const taskCount = userTasks.filter(t => t.project.id === project.id).length;
                    return (
                      <SelectItem key={project.id} value={project.id}>
                        {project.name} ({taskCount})
                      </SelectItem>
                    );
                  })}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-neutral-100 flex items-center justify-center">
                <Lock className="h-5 w-5 text-neutral-600" />
              </div>
              <div>
                <p className="text-2xl text-neutral-900">{tasksByStatus.locked.length}</p>
                <p className="text-xs text-neutral-500">Waiting to Start</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl text-neutral-900">{tasksByStatus.inProgress.length}</p>
                <p className="text-xs text-neutral-500">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-yellow-100 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl text-neutral-900">{tasksByStatus.inReview.length}</p>
                <p className="text-xs text-neutral-500">In Review</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl text-neutral-900">{tasksByStatus.approved.length}</p>
                <p className="text-xs text-neutral-500">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Kanban Columns */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {renderColumn(
          'Waiting to Start',
          tasksByStatus.locked,
          <Lock className="h-4 w-4 text-neutral-500" />,
          'No tasks waiting to start'
        )}
        {renderColumn(
          'In Progress',
          tasksByStatus.inProgress,
          <Clock className="h-4 w-4 text-blue-500" />,
          'No tasks in progress'
        )}
        {renderColumn(
          'In Review',
          tasksByStatus.inReview,
          <AlertCircle className="h-4 w-4 text-yellow-500" />,
          'No tasks in review'
        )}
        {renderColumn(
          'Completed',
          tasksByStatus.approved,
          <CheckCircle2 className="h-4 w-4 text-green-500" />,
          'No completed tasks'
        )}
      </div>
    </div>
  );
}
