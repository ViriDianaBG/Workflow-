import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { PDFRequirement, PDFDesignData } from '../lib/pdfMocks';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface PDFViewerProps {
  type: 'requirements' | 'design';
  data: PDFRequirement[] | PDFDesignData[];
  fileName: string;
}

export function PDFViewer({ type, data, fileName }: PDFViewerProps) {
  if (type === 'requirements') {
    const requirements = data as PDFRequirement[];
    
    return (
      <Card>
        <CardHeader>
          <CardTitle>Requirements Document</CardTitle>
          <CardDescription>{fileName}</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Parameter</TableHead>
                <TableHead>Specification</TableHead>
                <TableHead>Tolerance</TableHead>
                <TableHead>Priority</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {requirements.map((req, idx) => (
                <TableRow key={idx}>
                  <TableCell>{req.parameter}</TableCell>
                  <TableCell>{req.specification}</TableCell>
                  <TableCell>{req.tolerance}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={req.priority === 'critical' ? 'destructive' : req.priority === 'common' ? 'default' : 'outline'}
                      className="text-xs"
                    >
                      {req.priority === 'critical' ? 'Critical' : req.priority === 'common' ? 'Common' : 'Minor'}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    );
  }
  
  // Design view
  const design = data as PDFDesignData[];
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Design Document</CardTitle>
        <CardDescription>{fileName}</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Parameter</TableHead>
              <TableHead>Current Value</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {design.map((item, idx) => (
              <TableRow 
                key={idx}
                className={
                  item.status === 'non-compliant' ? 'bg-red-50' : 
                  item.status === 'missing' ? 'bg-amber-50' : 
                  'bg-green-50/30'
                }
              >
                <TableCell>{item.parameter}</TableCell>
                <TableCell>{item.actualValue}</TableCell>
                <TableCell>
                  <div className="flex items-center space-x-2">
                    {item.status === 'compliant' && (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-green-600" />
                        <span className="text-sm text-green-700">Compliant</span>
                      </>
                    )}
                    {item.status === 'non-compliant' && (
                      <>
                        <XCircle className="h-4 w-4 text-red-600" />
                        <span className="text-sm text-red-700">Non-Compliant</span>
                      </>
                    )}
                    {item.status === 'missing' && (
                      <>
                        <AlertCircle className="h-4 w-4 text-amber-600" />
                        <span className="text-sm text-amber-700">Missing</span>
                      </>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
