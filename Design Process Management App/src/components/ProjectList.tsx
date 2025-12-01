import { useState, useMemo } from 'react';
import { Project, User } from '../types';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Plus, Search, ArrowUpDown, Filter } from 'lucide-react';
import { CreateProjectDialog } from './CreateProjectDialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface ProjectListProps {
  projects: Project[];
  user: User;
  onProjectSelect: (project: Project) => void;
  onProjectCreate: (project: Project) => void;
  users: User[];
}

export function ProjectList({ projects, user, onProjectSelect, onProjectCreate, users }: ProjectListProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'lastModified' | 'status'>('lastModified');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const getStatusBadge = (status: Project['status']) => {
    const variants: Record<Project['status'], { className: string, label: string }> = {
      active: { className: 'bg-blue-100 text-blue-800 border-blue-200', label: 'Active' },
      completed: { className: 'bg-green-100 text-green-800 border-green-200', label: 'Approved' },
      'on-hold': { className: 'bg-yellow-100 text-yellow-800 border-yellow-200', label: 'In Review' }
    };
    const { className, label } = variants[status];
    return <Badge variant="outline" className={className}>{label}</Badge>;
  };

  const getPendingActionBadge = (pendingAction?: string) => {
    if (!pendingAction) return null;
    
    const isUrgent = pendingAction.includes('Approval');
    return (
      <Badge 
        variant="outline" 
        className={isUrgent ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-gray-50 text-gray-700 border-gray-200'}
      >
        {pendingAction}
      </Badge>
    );
  };

  const getUserName = (userId: string) => {
    return users.find(u => u.id === userId)?.name || 'Unknown';
  };

  const getPendingAction = (project: Project): string | undefined => {
    // Check if there are any layers in review
    const layersInReview = project.layers.filter(l => 
      l.status === 'in-review' && 
      l.designs.some(d => d.status === 'in-review')
    );

    if (layersInReview.length > 0) {
      if (user.role === 'supervisor') {
        return 'Requires Your Approval';
      } else {
        return "Requires Supervisor's Approval";
      }
    }

    // Check if there are locked layers waiting for previous approval
    const hasLockedLayers = project.layers.some(l => l.status === 'locked');
    if (hasLockedLayers && user.role === 'designer') {
      return 'Awaiting Layer Unlock';
    }

    // Check if designer needs to upload
    const assignedLayers = project.layers.filter(l => 
      l.assignedTo === user.id && 
      l.status === 'in-progress' &&
      l.requirementsFile
    );
    if (assignedLayers.length > 0) {
      if (user.role === 'designer') {
        return 'Upload Required';
      } else if (user.role === 'supervisor') {
        return 'Awaiting Designer Upload';
      }
    }

    return project.pendingAction;
  };

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const filteredAndSortedProjects = useMemo(() => {
    let filtered = projects;

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(p => p.status === statusFilter);
    }

    // Sort
    filtered = [...filtered].sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'lastModified':
          comparison = new Date(a.lastModified).getTime() - new Date(b.lastModified).getTime();
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return filtered;
  }, [projects, searchQuery, statusFilter, sortBy, sortOrder]);

  const toggleSort = (column: 'name' | 'lastModified' | 'status') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-neutral-900">Document Space</h2>
          <p className="text-neutral-600 mt-1">
            Manage your design documents and their versions
          </p>
        </div>
        {user.role === 'supervisor' && (
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Button>
        )}
      </div>

      {/* Search and Filter Bar */}
      <div className="flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <Input
            placeholder="Search documents by name or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="on-hold">In Review</SelectItem>
            <SelectItem value="completed">Approved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-neutral-50">
                <TableHead className="text-left min-w-[280px]">
                  <button 
                    onClick={() => toggleSort('name')}
                    className="flex items-center gap-2 hover:text-neutral-900"
                  >
                    Document Name
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead className="text-right min-w-[100px]">Current Version</TableHead>
                <TableHead className="text-left min-w-[120px]">
                  <button 
                    onClick={() => toggleSort('status')}
                    className="flex items-center gap-2 hover:text-neutral-900"
                  >
                    Status
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead className="text-left min-w-[160px]">
                  <button 
                    onClick={() => toggleSort('lastModified')}
                    className="flex items-center gap-2 hover:text-neutral-900"
                  >
                    Last Saved
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead className="text-left min-w-[140px]">Saved By</TableHead>
                <TableHead className="text-left min-w-[180px]">Pending Action</TableHead>
                <TableHead className="text-right min-w-[80px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedProjects.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-12 text-neutral-500">
                    {searchQuery || statusFilter !== 'all' 
                      ? 'No documents match your filters' 
                      : 'No documents yet. Create your first document to get started.'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredAndSortedProjects.map((project) => {
                  const pendingAction = getPendingAction(project);
                  return (
                  <TableRow 
                    key={project.id} 
                    className={`cursor-pointer hover:bg-neutral-50 ${pendingAction?.includes('Your Approval') ? 'bg-orange-50/30' : ''}`}
                    onClick={() => onProjectSelect(project)}
                  >
                    <TableCell className="text-left">
                      <div className="max-w-[280px]">
                        <div className="text-neutral-900 truncate">{project.name}</div>
                        <div className="text-neutral-500 text-sm truncate">{project.description}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right whitespace-nowrap">
                      <span className="text-neutral-700">{project.currentVersion}</span>
                    </TableCell>
                    <TableCell className="text-left">
                      {getStatusBadge(project.status)}
                    </TableCell>
                    <TableCell className="text-left text-neutral-700 whitespace-nowrap">
                      {formatDateTime(project.lastModified)}
                    </TableCell>
                    <TableCell className="text-left text-neutral-700 whitespace-nowrap">
                      {getUserName(project.lastModifiedBy)}
                    </TableCell>
                    <TableCell className="text-left">
                      {getPendingActionBadge(getPendingAction(project))}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          onProjectSelect(project);
                        }}
                      >
                        Open
                      </Button>
                    </TableCell>
                  </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Results Summary */}
      <div className="text-sm text-neutral-600">
        Showing {filteredAndSortedProjects.length} of {projects.length} documents
      </div>

      <CreateProjectDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onCreate={(project) => {
          onProjectCreate(project);
          setIsCreateDialogOpen(false);
        }}
        users={users}
      />
    </div>
  );
}