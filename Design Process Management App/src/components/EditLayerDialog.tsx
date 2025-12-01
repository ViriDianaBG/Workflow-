import { useState, useEffect } from 'react';
import { Layer, User } from '../types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

interface EditLayerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  layer: Layer;
  designers: User[];
  allLayers: Layer[];
  onUpdate: (updates: Partial<Layer>) => void;
}

export function EditLayerDialog({ 
  open, 
  onOpenChange, 
  layer,
  designers,
  allLayers,
  onUpdate 
}: EditLayerDialogProps) {
  const [name, setName] = useState(layer.name);
  const [description, setDescription] = useState(layer.description);
  const [assignedTo, setAssignedTo] = useState(layer.assignedTo);
  const [priority, setPriority] = useState(layer.priority || 'medium');
  const [dependsOn, setDependsOn] = useState<string | undefined>(layer.dependsOn);
  const [deadline, setDeadline] = useState<Date | undefined>(
    layer.deadline ? new Date(layer.deadline) : undefined
  );

  useEffect(() => {
    setName(layer.name);
    setDescription(layer.description);
    setAssignedTo(layer.assignedTo);
    setPriority(layer.priority || 'medium');
    setDependsOn(layer.dependsOn);
    setDeadline(layer.deadline ? new Date(layer.deadline) : undefined);
  }, [layer]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    onUpdate({
      name,
      description,
      assignedTo,
      priority,
      dependsOn: dependsOn || undefined,
      deadline: deadline?.toISOString()
    });
    
    onOpenChange(false);
  };

  // Get available layers for dependency (excluding current layer and layers that depend on current layer)
  const availableDependencyLayers = allLayers.filter(l => {
    // Can't depend on itself
    if (l.id === layer.id) return false;
    
    // Can't depend on a layer that depends on this layer (circular dependency)
    if (l.dependsOn === layer.id) return false;
    
    // Can't depend on layers that come after in order
    if (l.order >= layer.order) return false;
    
    return true;
  }).sort((a, b) => a.order - b.order);

  // Check if any layers depend on this layer
  const dependentLayers = allLayers.filter(l => l.dependsOn === layer.id);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Edit Layer Settings</DialogTitle>
            <DialogDescription>
              Update layer information, assignment, and deadlines
            </DialogDescription>
          </DialogHeader>
          
          {dependentLayers.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
              <p className="font-medium">⚠️ Layer Dependencies</p>
              <p className="text-xs mt-1">
                {dependentLayers.length} layer{dependentLayers.length > 1 ? 's' : ''} depend{dependentLayers.length === 1 ? 's' : ''} on this layer: {dependentLayers.map(l => `Layer ${l.order}`).join(', ')}
              </p>
            </div>
          )}
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Layer Name *</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Base Structure, Seat Surface"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the layer requirements and specifications"
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="designer">Assigned Designer *</Label>
              <Select value={assignedTo} onValueChange={setAssignedTo}>
                <SelectTrigger id="designer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {designers.map(designer => (
                    <SelectItem key={designer.id} value={designer.id}>
                      {designer.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={priority} onValueChange={(value: 'low' | 'medium' | 'high') => setPriority(value)}>
                <SelectTrigger id="priority">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dependency">Depends On (optional)</Label>
              <Select value={dependsOn || 'none'} onValueChange={(value) => setDependsOn(value === 'none' ? undefined : value)}>
                <SelectTrigger id="dependency">
                  <SelectValue placeholder="No dependency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No dependency</SelectItem>
                  {availableDependencyLayers.map(l => (
                    <SelectItem key={l.id} value={l.id}>
                      Layer {l.order}: {l.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-neutral-500">
                This layer will be locked until the selected layer is approved
              </p>
            </div>

            <div className="space-y-2">
              <Label>Deadline (optional)</Label>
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
