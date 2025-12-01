import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { PDFRequirement, PDFDesignData } from '../lib/pdfMocks';
import { CheckCircle2, XCircle, AlertCircle, ArrowRight } from 'lucide-react';

interface RequirementsComparisonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  requirements: PDFRequirement[];
  design: PDFDesignData[];
  requirementsFileName: string;
  designFileName: string;
}

export function RequirementsComparisonDialog({ 
  open, 
  onOpenChange, 
  requirements, 
  design,
  requirementsFileName,
  designFileName
}: RequirementsComparisonDialogProps) {
  // Create comparison data
  const comparison = requirements.map(req => {
    const designData = design.find(d => d.parameter === req.parameter);
    return {
      requirement: req,
      design: designData
    };
  });

  const compliantCount = comparison.filter(c => c.design?.status === 'compliant').length;
  const nonCompliantCount = comparison.filter(c => c.design?.status === 'non-compliant').length;
  const missingCount = comparison.filter(c => c.design?.status === 'missing' || !c.design).length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-[95vw] sm:!max-w-[95vw] w-full max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Requirements vs. Design Analysis</DialogTitle>
          <DialogDescription>
            Automated comparison between requirements and design specifications
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">{requirementsFileName}</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Design</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-neutral-600">{designFileName}</p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-neutral-50">
            <CardContent className="pt-6">
              <div className="flex justify-around">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <span className="text-2xl text-green-700">{compliantCount}</span>
                  </div>
                  <p className="text-xs text-neutral-600">Compliant</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <XCircle className="h-5 w-5 text-red-600" />
                    <span className="text-2xl text-red-700">{nonCompliantCount}</span>
                  </div>
                  <p className="text-xs text-neutral-600">Non-Compliant</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <AlertCircle className="h-5 w-5 text-amber-600" />
                    <span className="text-2xl text-amber-700">{missingCount}</span>
                  </div>
                  <p className="text-xs text-neutral-600">Missing</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detailed Analysis</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="w-full overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="min-w-[150px]">Parameter</TableHead>
                      <TableHead className="min-w-[200px]">Requirement</TableHead>
                      <TableHead className="min-w-[100px]">Tolerance</TableHead>
                      <TableHead className="w-12 text-center"></TableHead>
                      <TableHead className="min-w-[150px]">Design Value</TableHead>
                      <TableHead className="min-w-[120px]">Status</TableHead>
                      <TableHead className="min-w-[100px]">Priority</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {comparison.map((item, idx) => {
                      const { requirement, design } = item;
                      let rowClass = '';
                      
                      if (design?.status === 'non-compliant') {
                        rowClass = 'bg-red-50 border-l-4 border-l-red-500';
                      } else if (design?.status === 'missing' || !design) {
                        rowClass = 'bg-amber-50 border-l-4 border-l-amber-500';
                      } else if (design?.status === 'compliant') {
                        rowClass = 'bg-green-50/30 border-l-4 border-l-green-500';
                      }

                      return (
                        <TableRow key={idx} className={rowClass}>
                          <TableCell className="break-words whitespace-normal">{requirement.parameter}</TableCell>
                          <TableCell className="break-words whitespace-normal">{requirement.specification}</TableCell>
                          <TableCell className="text-sm text-neutral-600 whitespace-normal">{requirement.tolerance}</TableCell>
                          <TableCell className="text-center">
                            <ArrowRight className="h-4 w-4 text-neutral-400 mx-auto" />
                          </TableCell>
                          <TableCell className="break-words whitespace-normal">
                            {design ? (
                              <span className={
                                design.status === 'compliant' ? 'text-green-700' :
                                design.status === 'non-compliant' ? 'text-red-700' :
                                'text-amber-700'
                              }>
                                {design.actualValue}
                              </span>
                            ) : (
                              <span className="text-amber-700 italic">Not specified</span>
                            )}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {design?.status === 'compliant' && (
                              <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300 text-xs">
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Compliant
                              </Badge>
                            )}
                            {design?.status === 'non-compliant' && (
                              <Badge variant="outline" className="bg-red-100 text-red-700 border-red-300 text-xs">
                                <XCircle className="h-3 w-3 mr-1" />
                                Error
                              </Badge>
                            )}
                            {(design?.status === 'missing' || !design) && (
                              <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-300 text-xs">
                                <AlertCircle className="h-3 w-3 mr-1" />
                                Missing
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            <Badge 
                              variant={requirement.priority === 'critical' ? 'destructive' : requirement.priority === 'common' ? 'default' : 'outline'}
                              className="text-xs"
                            >
                              {requirement.priority === 'critical' ? 'Critical' : 
                               requirement.priority === 'common' ? 'Common' : 'Minor'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {nonCompliantCount > 0 && (
            <Card className="border-red-200 bg-red-50">
              <CardHeader>
                <CardTitle className="text-red-900 flex items-center space-x-2">
                  <XCircle className="h-5 w-5" />
                  <span>Found Deviations</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {comparison
                    .filter(c => c.design?.status === 'non-compliant')
                    .map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <XCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-red-900">
                            <strong>{item.requirement.parameter}:</strong> Required: {item.requirement.specification} ({item.requirement.tolerance}), 
                            Actual: {item.design?.actualValue}
                          </span>
                        </div>
                      </li>
                    ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {missingCount > 0 && (
            <Card className="border-amber-200 bg-amber-50">
              <CardHeader>
                <CardTitle className="text-amber-900 flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5" />
                  <span>Missing Specifications</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {comparison
                    .filter(c => c.design?.status === 'missing' || !c.design)
                    .map((item, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                        <div>
                          <span className="text-amber-900">
                            <strong>{item.requirement.parameter}:</strong> No specification found in design document
                          </span>
                        </div>
                      </li>
                    ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
