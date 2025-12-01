import { useState } from 'react';
import { Project, User } from '../types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';

interface CreateProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (project: Project) => void;
  users: User[];
}

export function CreateProjectDialog({ open, onOpenChange, onCreate, users }: CreateProjectDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedDesigners, setSelectedDesigners] = useState<string[]>([]);
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const now = new Date().toISOString();
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name,
      description,
      createdBy: users.find(u => u.role === 'supervisor')?.id || '1',
      createdAt: now,
      lastModified: now,
      lastModifiedBy: users.find(u => u.role === 'supervisor')?.id || '1',
      currentVersion: 'v1.0',
      status: 'active',
      layers: [],
      assignedDesigners: selectedDesigners,
      deadline: deadline || undefined
    };

    onCreate(newProject);
    
    // Reset form
    setName('');
    setDescription('');
    setSelectedDesigners([]);
    setDeadline('');
    onOpenChange(false);
  };

  const designers = users.filter(u => u.role === 'designer');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Document</DialogTitle>
          <DialogDescription>
            Create a new industrial design project
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Project Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Office Chair Series X-200"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Project description..."
                rows={3}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Project Deadline (optional)</Label>
              <Input
                id="deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Assign Designers</Label>
              <div className="space-y-2">
                {designers.map(designer => (
                  <label key={designer.id} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedDesigners.includes(designer.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedDesigners([...selectedDesigners, designer.id]);
                        } else {
                          setSelectedDesigners(selectedDesigners.filter(id => id !== designer.id));
                        }
                      }}
                      className="rounded border-neutral-300"
                    />
                    <span className="text-sm">{designer.name} ({designer.email})</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Project
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
