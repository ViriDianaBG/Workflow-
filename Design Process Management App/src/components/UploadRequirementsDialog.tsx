import { useState } from 'react';
import { RequirementFile, User } from '../types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Upload } from 'lucide-react';

interface UploadRequirementsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload: (requirements: RequirementFile) => void;
  layerId: string;
  user: User;
}

export function UploadRequirementsDialog({ open, onOpenChange, onUpload, layerId, user }: UploadRequirementsDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [criticalReqs, setCriticalReqs] = useState('');
  const [commonReqs, setCommonReqs] = useState('');
  const [minorReqs, setMinorReqs] = useState('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) return;

    const newRequirements: RequirementFile = {
      id: `req-${Date.now()}`,
      name: selectedFile.name,
      uploadedAt: new Date().toISOString(),
      uploadedBy: user.id,
      url: '#',
      criticalRequirements: criticalReqs.split('\n').filter(r => r.trim()),
      commonRequirements: commonReqs.split('\n').filter(r => r.trim()),
      minorRequirements: minorReqs.split('\n').filter(r => r.trim())
    };

    onUpload(newRequirements);
    
    // Reset form
    setSelectedFile(null);
    setCriticalReqs('');
    setCommonReqs('');
    setMinorReqs('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Upload Requirements</DialogTitle>
          <DialogDescription>
            Upload the requirements file and define the requirements
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="req-file">Requirements File</Label>
              <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-neutral-400 transition-colors">
                <input
                  id="req-file"
                  type="file"
                  onChange={handleFileSelect}
                  accept=".pdf,.doc,.docx"
                  className="hidden"
                  required
                />
                <label htmlFor="req-file" className="cursor-pointer">
                  <Upload className="h-8 w-8 text-neutral-400 mx-auto mb-2" />
                  <p className="text-sm text-neutral-600">
                    {selectedFile ? selectedFile.name : 'Click here or drag a file'}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1">
                    PDF or Word document
                  </p>
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="critical">Critical Requirements (one per line)</Label>
              <Textarea
                id="critical"
                value={criticalReqs}
                onChange={(e) => setCriticalReqs(e.target.value)}
                placeholder="e.g. Load capacity minimum 120kg&#10;Material thickness min. 2.5mm"
                rows={4}
                required
              />
              <p className="text-xs text-neutral-500">
                These requirements must be fulfilled
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="common">Common Requirements (one per line)</Label>
              <Textarea
                id="common"
                value={commonReqs}
                onChange={(e) => setCommonReqs(e.target.value)}
                placeholder="e.g. Powder coating in RAL 9006&#10;Caster diameter 50mm ±2mm"
                rows={3}
              />
              <p className="text-xs text-neutral-500">
                Important requirements that should be considered
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="minor">Minor Requirements (one per line)</Label>
              <Textarea
                id="minor"
                value={minorReqs}
                onChange={(e) => setMinorReqs(e.target.value)}
                placeholder="e.g. Aesthetically pleasing design&#10;Easy assembly"
                rows={2}
              />
              <p className="text-xs text-neutral-500">
                Optional improvements and wishes
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Upload Requirements
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
