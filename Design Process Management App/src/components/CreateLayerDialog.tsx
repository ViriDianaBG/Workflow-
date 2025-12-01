import { useState } from 'react';
import { Layer } from '../types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface CreateLayerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (layer: Layer) => void;
  projectId: string;
  existingLayers: Layer[];
}

export function CreateLayerDialog({ open, onOpenChange, onCreate, projectId, existingLayers }: CreateLayerDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [dependsOn, setDependsOn] = useState<string>('');
  const [deadline, setDeadline] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const actualDependsOn = dependsOn && dependsOn !== 'none' ? dependsOn : undefined;
    
    const newLayer: Layer = {
      id: `layer-${Date.now()}`,
      projectId,
      name,
      description,
      order: existingLayers.length + 1,
      status: actualDependsOn && existingLayers.find(l => l.id === actualDependsOn)?.status !== 'approved' ? 'locked' : 'in-progress',
      dependsOn: actualDependsOn,
      designs: [],
      deadline: deadline || undefined,
      priority
    };

    onCreate(newLayer);
    
    // Reset form
    setName('');
    setDescription('');
    setDependsOn('');
    setDeadline('');
    setPriority('medium');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Layer</DialogTitle>
          <DialogDescription>
            Add a new layer to the project
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Layer Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Chair Legs & Casters"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Layer description..."
                rows={3}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline (optional)</Label>
              <Input
                id="deadline"
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority">Priority</Label>
              <Select value={priority} onValueChange={(value) => setPriority(value as 'low' | 'medium' | 'high')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {existingLayers.length > 0 && (
              <div className="space-y-2">
                <Label htmlFor="depends">Depends On (optional)</Label>
                <Select value={dependsOn} onValueChange={setDependsOn}>
                  <SelectTrigger>
                    <SelectValue placeholder="No dependency" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No dependency</SelectItem>
                    {existingLayers.map(layer => (
                      <SelectItem key={layer.id} value={layer.id}>
                        Layer {layer.order}: {layer.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-neutral-500">
                  If a dependency is set, the layer will be locked until the previous layer is approved.
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Create Layer
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
