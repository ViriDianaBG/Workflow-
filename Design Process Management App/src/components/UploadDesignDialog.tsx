import { useState } from 'react';
import { Layer, User, Design } from '../types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Upload, Loader2 } from 'lucide-react';
import { simulateAIValidation } from '../lib/validation';
import { Checkbox } from './ui/checkbox';
import { Textarea } from './ui/textarea';

interface UploadDesignDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload: (design: Design) => void;
  layer: Layer;
  user: User;
  nextVersion: number;
}

export function UploadDesignDialog({ open, onOpenChange, onUpload, layer, user, nextVersion }: UploadDesignDialogProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [confirmOverride, setConfirmOverride] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);
  const [versionNote, setVersionNote] = useState('');

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setValidationResult(null);
      setConfirmOverride(false);
    }
  };

  const handleValidate = async () => {
    if (!selectedFile || !layer.requirementsFile) return;

    setIsValidating(true);
    
    // Simulate AI validation with delay
    setTimeout(() => {
      const result = simulateAIValidation(selectedFile.name, layer.requirementsFile!, layer.id);
      setValidationResult(result);
      setIsValidating(false);
    }, 2000);
  };

  const handleUpload = () => {
    if (!selectedFile || !validationResult) return;

    // Check if we can upload
    const hasCriticalErrors = validationResult.criticalErrors.length > 0;
    if (hasCriticalErrors && !confirmOverride) {
      return;
    }

    const newDesign: Design = {
      id: `design-${Date.now()}`,
      layerId: layer.id,
      fileName: selectedFile.name,
      uploadedBy: user.id,
      uploadedAt: new Date().toISOString(),
      version: nextVersion,
      versionNote: versionNote.trim() || undefined,
      status: validationResult.passed ? 'validated' : 'pending-validation',
      validationResult,
      overrideConfirmed: hasCriticalErrors ? confirmOverride : undefined,
      fileUrl: `#download-${selectedFile.name}` // Simulated download URL
    };

    onUpload(newDesign);
    
    // Reset form
    setSelectedFile(null);
    setValidationResult(null);
    setConfirmOverride(false);
    setVersionNote('');
    onOpenChange(false);
  };

  const hasCriticalErrors = validationResult?.criticalErrors.length > 0;
  const canUpload = validationResult && (!hasCriticalErrors || confirmOverride);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Save New Version</DialogTitle>
          <DialogDescription>
            Upload your design file and validate it against requirements
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="versionNote">Version Note (Optional)</Label>
            <Textarea
              id="versionNote"
              value={versionNote}
              onChange={(e) => setVersionNote(e.target.value)}
              placeholder="Describe what changed in this version..."
              rows={2}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">Design File</Label>
            <div className="border-2 border-dashed border-neutral-300 rounded-lg p-6 text-center hover:border-neutral-400 transition-colors">
              <input
                id="file"
                type="file"
                onChange={handleFileSelect}
                accept=".step,.stp,.iges,.igs,.stl,.pdf"
                className="hidden"
              />
              <label htmlFor="file" className="cursor-pointer">
                <Upload className="h-8 w-8 text-neutral-400 mx-auto mb-2" />
                <p className="text-sm text-neutral-600">
                  {selectedFile ? selectedFile.name : 'Click here or drag a file'}
                </p>
                <p className="text-xs text-neutral-500 mt-1">
                  STEP, IGES, STL or PDF
                </p>
              </label>
            </div>
          </div>

          {selectedFile && !validationResult && (
            <Button 
              onClick={handleValidate} 
              disabled={isValidating}
              className="w-full"
            >
              {isValidating ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  AI Validation Running...
                </>
              ) : (
                'Validate Against Requirements'
              )}
            </Button>
          )}

          {validationResult && (
            <div className="space-y-3 p-4 bg-neutral-50 rounded-lg border border-neutral-200">
              <h4 className="text-sm">Validation Result:</h4>
              
              {validationResult.passed ? (
                <div className="text-sm text-green-700 bg-green-50 p-3 rounded border border-green-200">
                  ✓ All critical requirements met
                </div>
              ) : (
                <>
                  {validationResult.criticalErrors.length > 0 && (
                    <div className="text-sm text-red-700 bg-red-50 p-3 rounded border border-red-200">
                      ✗ {validationResult.criticalErrors.length} critical errors found
                    </div>
                  )}
                  {validationResult.commonErrors.length > 0 && (
                    <div className="text-sm text-amber-700 bg-amber-50 p-3 rounded border border-amber-200">
                      ⚠ {validationResult.commonErrors.length} common errors found
                    </div>
                  )}
                </>
              )}

              {hasCriticalErrors && (
                <div className="flex items-start space-x-2 p-3 bg-white rounded border border-neutral-200">
                  <Checkbox
                    id="override"
                    checked={confirmOverride}
                    onCheckedChange={(checked) => setConfirmOverride(checked as boolean)}
                  />
                  <label
                    htmlFor="override"
                    className="text-sm cursor-pointer leading-tight"
                  >
                    I confirm that I want to upload the design despite critical errors.
                    The design will need to be revised later.
                  </label>
                </div>
              )}

              <div className="text-xs text-neutral-600">
                <p>Version: {nextVersion}</p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => {
            setSelectedFile(null);
            setValidationResult(null);
            setConfirmOverride(false);
            setVersionNote('');
            onOpenChange(false);
          }}>
            Cancel
          </Button>
          <Button 
            onClick={handleUpload} 
            disabled={!canUpload}
          >
            Save Version
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
