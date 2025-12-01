import { useState } from 'react';
import { Design, Layer } from '../types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { CheckCircle2, XCircle } from 'lucide-react';

interface SupervisorReviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  design: Design;
  layer: Layer;
  onApprove: (designId: string) => void;
  onReject: (designId: string, feedback: string) => void;
  onRequestChanges: (layerId: string, feedback: string) => void;
}

export function SupervisorReviewDialog({ 
  open, 
  onOpenChange, 
  design, 
  layer,
  onApprove, 
  onReject,
  onRequestChanges 
}: SupervisorReviewDialogProps) {
  const [feedback, setFeedback] = useState('');
  const [action, setAction] = useState<'approve' | 'reject' | null>(null);

  const handleSubmit = () => {
    console.log('=== SupervisorReviewDialog handleSubmit ===', { action, designId: design.id });
    if (action === 'approve') {
      console.log('Calling onApprove');
      onApprove(design.id);
    } else if (action === 'reject') {
      console.log('Calling onReject');
      // Feedback is optional for rejection
      onReject(design.id, feedback || 'Design rejected by supervisor');
    }
    
    setFeedback('');
    setAction(null);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Review Design Submission</DialogTitle>
          <DialogDescription>
            {design.validationResult?.passed 
              ? 'This design meets all requirements. Review and approve or request changes.'
              : 'This design has validation issues. Review and decide whether to accept or reject.'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="p-4 bg-neutral-50 rounded-lg border border-neutral-200">
            <p className="text-sm text-neutral-600 mb-1">File:</p>
            <p className="text-neutral-900">{design.fileName}</p>
            <p className="text-xs text-neutral-500 mt-2">
              Version {design.version} • Uploaded on {new Date(design.uploadedAt).toLocaleString('en-US')}
            </p>
            {design.overrideConfirmed && (
              <div className="mt-2 text-xs text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                ⚠ Uploaded with critical errors (Override confirmed)
              </div>
            )}
          </div>

          {design.validationResult && (
            <div className="space-y-2">
              <p className="text-sm">AI Validation Result:</p>
              {design.validationResult.passed ? (
                <div className="text-sm text-green-700 bg-green-50 p-3 rounded border border-green-200">
                  ✓ All critical requirements met
                  <p className="text-xs text-green-600 mt-1">
                    Designer opted to submit for manual review
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {design.validationResult.criticalErrors.length > 0 && (
                    <div className="text-sm text-red-700 bg-red-50 p-3 rounded border border-red-200">
                      ✗ {design.validationResult.criticalErrors.length} critical error(s)
                    </div>
                  )}
                  {design.validationResult.commonErrors.length > 0 && (
                    <div className="text-sm text-amber-700 bg-amber-50 p-3 rounded border border-amber-200">
                      ⚠ {design.validationResult.commonErrors.length} common error(s)
                    </div>
                  )}
                  {design.validationResult.minorErrors.length > 0 && (
                    <div className="text-sm text-blue-700 bg-blue-50 p-3 rounded border border-blue-200">
                      ℹ {design.validationResult.minorErrors.length} minor issue(s)
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="space-y-3">
            <Label>Your Decision:</Label>
            <p className="text-xs text-neutral-500">
              {design.validationResult?.passed
                ? 'Approve the design or request changes'
                : 'Accept the design despite validation issues or reject it for revision'}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                variant={action === 'approve' ? 'default' : 'outline'}
                onClick={() => setAction('approve')}
                className={action === 'approve' ? 'w-full bg-[#001E50] hover:bg-[#001E50]/90' : 'w-full'}
              >
                <CheckCircle2 className="h-4 w-4 mr-2" />
                {design.validationResult?.passed ? 'Approve Design' : 'Accept Design'}
              </Button>
              <Button
                type="button"
                variant={action === 'reject' ? 'destructive' : 'outline'}
                onClick={() => setAction('reject')}
                className="w-full"
              >
                <XCircle className="h-4 w-4 mr-2" />
                Request Changes
              </Button>
            </div>
          </div>

          {action === 'reject' && (
            <div className="space-y-2">
              <Label htmlFor="feedback">
                Feedback (optional)
              </Label>
              <Textarea
                id="feedback"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Provide feedback to help the designer improve the design..."
                rows={4}
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => {
            setFeedback('');
            setAction(null);
            onOpenChange(false);
          }}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={!action}
            className="bg-[#001E50] hover:bg-[#001E50]/90"
          >
            Confirm Decision
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
