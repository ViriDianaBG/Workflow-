import { useState, useEffect } from 'react';
import { Project, User } from '../types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { CalendarIcon, X } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface EditProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project;
  designers: User[];
  onUpdate: (updates: Partial<Project>) => void;
}

export function EditProjectDialog({ 
  open, 
  onOpenChange, 
  project,
  designers,
  onUpdate 
}: EditProjectDialogProps) {
  const [name, setName] = useState(project.name);
  const [description, setDescription] = useState(project.description);
  const [assignedDesigners, setAssignedDesigners] = useState<string[]>(project.assignedDesigners);
  const [deadline, setDeadline] = useState<Date | undefined>(
    project.deadline ? new Date(project.deadline) : undefined
  );

  useEffect(() => {
    setName(project.name);
    setDescription(project.description);
    setAssignedDesigners(project.assignedDesigners);
    setDeadline(project.deadline ? new Date(project.deadline) : undefined);
  }, [project]);

  const handleAddDesigner = (designerId: string) => {
    if (!assignedDesigners.includes(designerId)) {
      setAssignedDesigners([...assignedDesigners, designerId]);
    }
  };

  const handleRemoveDesigner = (designerId: string) => {
    setAssignedDesigners(assignedDesigners.filter(id => id !== designerId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (assignedDesigners.length === 0) {
      alert('Please assign at least one designer to the project');
      return;
    }
    
    onUpdate({
      name,
      description,
      assignedDesigners,
      deadline: deadline?.toISOString()
    });
    
    onOpenChange(false);
  };

  const availableDesigners = designers.filter(d => !assignedDesigners.includes(d.id));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Project Settings</DialogTitle>
            <DialogDescription>
              Update project information, team assignments, and deadlines
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Project Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Office Chair Series X-200"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the project goals and specifications"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label>Assigned Designers *</Label>
              {assignedDesigners.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-2">
                  {assignedDesigners.map(designerId => {
                    const designer = designers.find(d => d.id === designerId);
                    return (
                      <Badge key={designerId} variant="secondary" className="flex items-center gap-1">
                        {designer?.name}
                        <button
                          type="button"
                          onClick={() => handleRemoveDesigner(designerId)}
                          className="ml-1 hover:text-red-600"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    );
                  })}
                </div>
              )}
              {availableDesigners.length > 0 && (
                <Select onValueChange={handleAddDesigner} value="">
                  <SelectTrigger>
                    <SelectValue placeholder="Add designer..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDesigners.map(designer => (
                      <SelectItem key={designer.id} value={designer.id}>
                        {designer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            <div className="space-y-2">
              <Label>Project Deadline (optional)</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {deadline ? format(deadline, 'PPP') : 'No deadline set'}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={deadline}
                    onSelect={setDeadline}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-[#001E50] hover:bg-[#001E50]/90">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
