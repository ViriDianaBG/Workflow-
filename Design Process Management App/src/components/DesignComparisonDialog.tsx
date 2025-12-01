import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { DesignChange } from '../lib/pdfMocks';
import { ArrowRight } from 'lucide-react';

interface DesignComparisonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  oldFileName: string;
  newFileName: string;
  changes: DesignChange[];
}

export function DesignComparisonDialog({ 
  open, 
  onOpenChange, 
  oldFileName, 
  newFileName, 
  changes 
}: DesignComparisonDialogProps) {
  const modifiedCount = changes.filter(c => c.changeType === 'modified').length;
  const addedCount = changes.filter(c => c.changeType === 'added').length;
  const removedCount = changes.filter(c => c.changeType === 'removed').length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-[95vw] sm:!max-w-[95vw] w-full max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Design Comparison</DialogTitle>
          <DialogDescription>
            Comparison between two design versions
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Old Version</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">{oldFileName}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">New Version</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">{newFileName}</p>
              </CardContent>
            </Card>
          </div>

          <div className="flex space-x-2">
            {modifiedCount > 0 && (
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                {modifiedCount} Modified
              </Badge>
            )}
            {addedCount > 0 && (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                {addedCount} Added
              </Badge>
            )}
            {removedCount > 0 && (
              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                {removedCount} Removed
              </Badge>
            )}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Detailed Changes</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="w-full overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[150px]">Parameter</TableHead>
                      <TableHead className="min-w-[200px]">Old Version</TableHead>
                      <TableHead className="w-12 text-center"></TableHead>
                      <TableHead className="min-w-[200px]">New Version</TableHead>
                      <TableHead className="min-w-[100px]">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                <TableBody>
                  {changes.map((change, idx) => {
                    let rowClass = '';
                    let statusBadge = null;
                    
                    if (change.changeType === 'modified') {
                      rowClass = 'bg-blue-50 border-l-4 border-l-blue-400';
                      statusBadge = (
                        <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-300 text-xs">
                          Modified
                        </Badge>
                      );
                    } else if (change.changeType === 'added') {
                      rowClass = 'bg-green-50 border-l-4 border-l-green-400';
                      statusBadge = (
                        <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300 text-xs">
                          New
                        </Badge>
                      );
                    } else if (change.changeType === 'removed') {
                      rowClass = 'bg-red-50 border-l-4 border-l-red-400';
                      statusBadge = (
                        <Badge variant="outline" className="bg-red-100 text-red-700 border-red-300 text-xs">
                          Removed
                        </Badge>
                      );
                    }

                    return (
                      <TableRow key={idx} className={rowClass}>
                        <TableCell className="break-words whitespace-normal">{change.parameter}</TableCell>
                        <TableCell className="break-words whitespace-normal">
                          {change.changeType === 'modified' && (
                            <span className="line-through text-neutral-500">{change.oldValue}</span>
                          )}
                          {change.changeType === 'removed' && (
                            <span className="text-red-700">{change.oldValue}</span>
                          )}
                          {change.changeType === 'unchanged' && (
                            <span className="text-neutral-700">{change.oldValue}</span>
                          )}
                          {change.changeType === 'added' && (
                            <span className="text-neutral-400">—</span>
                          )}
                        </TableCell>
                        <TableCell className="text-center whitespace-nowrap">
                          {change.changeType !== 'unchanged' && change.changeType !== 'added' && change.changeType !== 'removed' && (
                            <ArrowRight className="h-4 w-4 text-neutral-400 mx-auto" />
                          )}
                        </TableCell>
                        <TableCell className="break-words whitespace-normal">
                          {change.changeType === 'modified' && (
                            <span className="text-blue-700">{change.newValue}</span>
                          )}
                          {change.changeType === 'added' && (
                            <span className="text-green-700">{change.newValue}</span>
                          )}
                          {change.changeType === 'removed' && (
                            <span className="text-neutral-400">—</span>
                          )}
                          {change.changeType === 'unchanged' && (
                            <span className="text-neutral-700">{change.newValue}</span>
                          )}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">{statusBadge}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
            <h4 className="text-sm mb-2">Legend:</h4>
            <div className="flex flex-wrap gap-3 text-xs">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-400 rounded"></div>
                <span className="text-neutral-600">Modified = Value was changed</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded"></div>
                <span className="text-neutral-600">New = Parameter added</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-400 rounded"></div>
                <span className="text-neutral-600">Removed = Parameter deleted</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
