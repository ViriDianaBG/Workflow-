import { useState } from 'react';
import { Layer, Project, User, Design, RequirementFile } from '../types';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, Upload, FileText, AlertCircle, CheckCircle2, Clock, AlertTriangle, File, Download, MessageSquare, GitCompare, FileSearch, MoreVertical, Star, Eye, XCircle } from 'lucide-react';
import { UploadDesignDialog } from './UploadDesignDialog';
import { UploadRequirementsDialog } from './UploadRequirementsDialog';
import { SupervisorReviewDialog } from './SupervisorReviewDialog';
import { DesignComparisonDialog } from './DesignComparisonDialog';
import { RequirementsComparisonDialog } from './RequirementsComparisonDialog';
import { EditLayerDialog } from './EditLayerDialog';
import { PDFViewer } from './PDFViewer';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { toast } from 'sonner@2.0.3';
import { mockRequirementsPDF, getDesignDataByFileName, compareDesigns } from '../lib/pdfMocks';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';
import { Switch } from './ui/switch';

interface LayerDetailProps {
  layer: Layer;
  project: Project;
  user: User;
  users: User[];
  onBack: () => void;
  onLayerUpdate: (layer: Layer) => void;
}

export function LayerDetail({ layer, project, user, users, onBack, onLayerUpdate }: LayerDetailProps) {
  const [isUploadDesignOpen, setIsUploadDesignOpen] = useState(false);
  const [isUploadRequirementsOpen, setIsUploadRequirementsOpen] = useState(false);
  const [reviewDialogOpen, setReviewDialogOpen] = useState(false);
  const [selectedDesignForReview, setSelectedDesignForReview] = useState<Design | null>(null);
  const [designComparisonOpen, setDesignComparisonOpen] = useState(false);
  const [requirementsComparisonOpen, setRequirementsComparisonOpen] = useState(false);
  const [compareDesign1, setCompareDesign1] = useState<string>('');
  const [compareDesign2, setCompareDesign2] = useState<string>('');
  const [showNamedOnly, setShowNamedOnly] = useState(false);
  const [selectedVersionForPreview, setSelectedVersionForPreview] = useState<Design | null>(null);
  const [isEditLayerOpen, setIsEditLayerOpen] = useState(false);

  const isAssignedDesigner = user.role === 'designer' && project.assignedDesigners.includes(user.id);
  const canUploadDesign = (isAssignedDesigner || user.role === 'supervisor') && layer.status !== 'locked';
  const canReview = user.role === 'supervisor';

  const handleDesignUpload = (design: Design) => {
    // Auto-approve if all requirements are met and validation passed
    const shouldAutoApprove = design.validationResult?.passed && 
      !design.overrideConfirmed &&
      design.validationResult.criticalErrors.length === 0 &&
      design.validationResult.commonErrors.length === 0;
    
    const finalDesign = shouldAutoApprove 
      ? { ...design, status: 'approved' as const }
      : design;
    
    const updatedLayer = {
      ...layer,
      designs: [...layer.designs, finalDesign],
      status: shouldAutoApprove ? 'approved' as const : 'in-review' as const
    };
    onLayerUpdate(updatedLayer);
    
    if (shouldAutoApprove) {
      toast.success('Version saved and automatically approved - all requirements met');
    } else {
      toast.success('Version saved - awaiting supervisor review');
    }
  };

  const handleRequirementsUpload = (requirements: RequirementFile) => {
    const updatedLayer = {
      ...layer,
      requirementsFile: requirements
    };
    onLayerUpdate(updatedLayer);
  };

  const handleApproveDesign = (designId: string) => {
    const updatedLayer = {
      ...layer,
      designs: layer.designs.map(d => 
        d.id === designId ? { ...d, status: 'approved' as const } : d
      ),
      status: 'approved' as const
    };
    onLayerUpdate(updatedLayer);
    toast.success('Design approved successfully');
  };

  const handleRejectDesign = (designId: string, feedback: string) => {
    console.log('=== handleRejectDesign CALLED ===', designId, feedback);
    const design = layer.designs.find(d => d.id === designId);
    const wasDesignApproved = design?.status === 'approved';
    const wasLayerApproved = layer.status === 'approved';
    
    // Check if any layers depend on this layer
    const dependentLayers = project.layers.filter(l => l.dependsOn === layer.id && l.status !== 'approved');
    
    console.log('Reject Design Debug:', {
      designId,
      wasDesignApproved,
      wasLayerApproved,
      currentLayerStatus: layer.status,
      dependentLayersCount: dependentLayers.length,
      dependentLayers: dependentLayers.map(l => ({ id: l.id, name: l.name, status: l.status }))
    });
    
    // If the design was approved and the layer is approved, we need to revert the layer to in-progress
    const newLayerStatus = wasDesignApproved && wasLayerApproved ? 'in-progress' as const : layer.status;
    
    console.log('New layer status will be:', newLayerStatus);
    
    const updatedLayer = {
      ...layer,
      designs: layer.designs.map(d => 
        d.id === designId ? { ...d, status: 'rejected' as const, supervisorFeedback: feedback } : d
      ),
      status: newLayerStatus
    };
    
    console.log('Calling onLayerUpdate with:', updatedLayer);
    onLayerUpdate(updatedLayer);
    
    if (wasDesignApproved && wasLayerApproved && dependentLayers.length > 0) {
      toast.error(`Design rejected. ${dependentLayers.length} dependent layer${dependentLayers.length > 1 ? 's' : ''} will be locked again.`);
    } else {
      toast.error('Design rejected - changes requested');
    }
  };

  const handleRequestChanges = (layerId: string, feedback: string) => {
    const updatedLayer = {
      ...layer,
      status: 'in-progress' as const,
      designs: layer.designs.map((d, idx) => 
        idx === layer.designs.length - 1 
          ? { ...d, supervisorFeedback: feedback, status: 'rejected' as const } 
          : d
      )
    };
    onLayerUpdate(updatedLayer);
    toast.info('Changes requested');
  };

  const handleDownloadDesign = (design: Design) => {
    toast.success(`Download started: ${design.fileName}`);
    console.log('Downloading:', design);
  };

  const handleRestoreVersion = (design: Design) => {
    toast.info(`Restoring version ${design.version}...`);
    console.log('Restoring:', design);
  };

  const handleNameVersion = (design: Design) => {
    const customName = prompt('Enter a name for this version:', design.namedVersion || '');
    if (customName !== null) {
      const updatedLayer = {
        ...layer,
        designs: layer.designs.map(d => 
          d.id === design.id ? { ...d, namedVersion: customName || undefined } : d
        )
      };
      onLayerUpdate(updatedLayer);
      toast.success(customName ? 'Version named successfully' : 'Version name removed');
    }
  };

  const handleCompareWithCurrent = (design: Design) => {
    if (latestDesign && design.id !== latestDesign.id) {
      setCompareDesign1(design.id);
      setCompareDesign2(latestDesign.id);
      setDesignComparisonOpen(true);
    }
  };

  const openReviewDialog = (design: Design) => {
    setSelectedDesignForReview(design);
    setReviewDialogOpen(true);
  };

  const handleCompareDesigns = () => {
    if (compareDesign1 && compareDesign2) {
      setDesignComparisonOpen(true);
    }
  };

  const handleCompareWithRequirements = () => {
    if (latestDesign) {
      setRequirementsComparisonOpen(true);
    }
  };

  const getComparisonChanges = () => {
    if (!compareDesign1 || !compareDesign2) return [];
    
    const design1 = layer.designs.find(d => d.id === compareDesign1);
    const design2 = layer.designs.find(d => d.id === compareDesign2);
    
    if (!design1 || !design2) return [];
    
    const data1 = getDesignDataByFileName(design1.fileName);
    const data2 = getDesignDataByFileName(design2.fileName);
    
    return compareDesigns(data1, data2);
  };

  const latestDesign = layer.designs.length > 0 ? layer.designs[layer.designs.length - 1] : null;
  
  const displayedDesigns = showNamedOnly 
    ? layer.designs.filter(d => d.namedVersion) 
    : layer.designs;

  const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      }).format(date),
      time: new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      }).format(date)
    };
  };

  const getUserName = (userId: string) => {
    return users.find(u => u.id === userId)?.name || 'Unknown';
  };

  return (
    <div className="space-y-6">
      <div>
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Document Space
        </Button>
        
        <div className="flex justify-between items-start">
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-neutral-900">{layer.name}</h2>
              <Badge variant={layer.status === 'locked' ? 'outline' : 'default'} className={
                layer.status === 'approved' ? 'bg-green-100 text-green-800 border-green-200' :
                layer.status === 'in-review' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' :
                layer.status === 'in-progress' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                ''
              }>
                {layer.status === 'locked' && 'Locked'}
                {layer.status === 'in-progress' && 'Draft'}
                {layer.status === 'in-review' && 'In Review'}
                {layer.status === 'approved' && 'Approved'}
              </Badge>
            </div>
            <p className="text-neutral-600 mt-2">{layer.description}</p>
            <div className="flex items-center space-x-4 mt-4 text-sm text-neutral-500">
              <span>Layer {layer.order}</span>
              <span>•</span>
              <span>Document: {project.name}</span>
            </div>
          </div>
          <div className="flex space-x-2">
            {user.role === 'supervisor' && (
              <Button variant="outline" onClick={() => setIsEditLayerOpen(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Edit Settings
              </Button>
            )}
            {user.role === 'supervisor' && !layer.requirementsFile && (
              <Button variant="outline" onClick={() => setIsUploadRequirementsOpen(true)}>
                <FileText className="h-4 w-4 mr-2" />
                Upload Requirements
              </Button>
            )}
            {canUploadDesign && layer.requirementsFile && (
              <Button onClick={() => setIsUploadDesignOpen(true)}>
                <Upload className="h-4 w-4 mr-2" />
                Save New Version
              </Button>
            )}
            {canReview && layer.status === 'in-review' && latestDesign && latestDesign.status === 'in-review' && (
              <Button onClick={() => openReviewDialog(latestDesign)} variant="default" className="bg-[#001E50] hover:bg-[#001E50]/90">
                <CheckCircle2 className="h-4 w-4 mr-2" />
                Review & Approve
              </Button>
            )}
          </div>
        </div>
      </div>

      {layer.status === 'locked' && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Layer Locked</AlertTitle>
          <AlertDescription>
            This layer is locked because the previous layer has not been approved yet.
            {layer.dependsOn && ` Depends on Layer ${project.layers.find(l => l.id === layer.dependsOn)?.order}.`}
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="requirements" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="requirements">Requirements</TabsTrigger>
          <TabsTrigger value="current">Current Version</TabsTrigger>
          <TabsTrigger value="history">Version History</TabsTrigger>
        </TabsList>

        <TabsContent value="requirements" className="space-y-4">
          {layer.requirementsFile ? (
            <>
              {latestDesign && (
                <div className="flex justify-end space-x-2">
                  <Button 
                    variant="outline" 
                    onClick={handleCompareWithRequirements}
                    className="flex items-center space-x-2"
                  >
                    <FileSearch className="h-4 w-4" />
                    <span>Compare Changes</span>
                  </Button>
                </div>
              )}
              
              <PDFViewer 
                type="requirements"
                data={mockRequirementsPDF}
                fileName={layer.requirementsFile.name}
              />

              <Card>
                <CardHeader>
                  <CardTitle>Requirements Document</CardTitle>
                  <CardDescription>{layer.requirementsFile.name}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-sm text-neutral-600">
                    <p>Uploaded: {new Date(layer.requirementsFile.uploadedAt).toLocaleString('en-US')}</p>
                    <p>By: {getUserName(layer.requirementsFile.uploadedBy)}</p>
                  </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertCircle className="h-5 w-5 text-red-500" />
                      <h4 className="text-neutral-900">Critical Requirements</h4>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-neutral-700">
                      {layer.requirementsFile.criticalRequirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-5 w-5 text-amber-500" />
                      <h4 className="text-neutral-900">Common Requirements</h4>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-neutral-700">
                      {layer.requirementsFile.commonRequirements.map((req, idx) => (
                        <li key={idx}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  {layer.requirementsFile.minorRequirements.length > 0 && (
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle2 className="h-5 w-5 text-neutral-400" />
                        <h4 className="text-neutral-900">Minor Requirements</h4>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-neutral-700">
                        {layer.requirementsFile.minorRequirements.map((req, idx) => (
                          <li key={idx}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            </>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <FileText className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
                <p className="text-neutral-500">
                  No requirements file uploaded.
                  {user.role === 'supervisor' && ' Upload a requirements file to get started.'}
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="current" className="space-y-4">
          {layer.designs.length >= 2 && (
            <Card className="bg-neutral-50">
              <CardHeader>
                <CardTitle className="text-sm flex items-center space-x-2">
                  <GitCompare className="h-4 w-4" />
                  <span>Compare Changes Between Versions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-600">First Version:</label>
                    <Select value={compareDesign1} onValueChange={setCompareDesign1}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        {layer.designs.map(design => (
                          <SelectItem key={design.id} value={design.id}>
                            v{design.version}: {design.fileName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs text-neutral-600">Second Version:</label>
                    <Select value={compareDesign2} onValueChange={setCompareDesign2}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select..." />
                      </SelectTrigger>
                      <SelectContent>
                        {layer.designs.map(design => (
                          <SelectItem key={design.id} value={design.id}>
                            v{design.version}: {design.fileName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <Button 
                  onClick={handleCompareDesigns}
                  disabled={!compareDesign1 || !compareDesign2 || compareDesign1 === compareDesign2}
                  className="w-full"
                  variant="outline"
                >
                  <GitCompare className="h-4 w-4 mr-2" />
                  Show Comparison
                </Button>
              </CardContent>
            </Card>
          )}

          {latestDesign && (
            <PDFViewer 
              type="design"
              data={getDesignDataByFileName(latestDesign.fileName)}
              fileName={latestDesign.fileName}
            />
          )}

          {latestDesign?.supervisorFeedback && (
            <Alert className={latestDesign.status === 'rejected' ? 'border-red-400 bg-red-50' : 'border-amber-400 bg-amber-50'}>
              <MessageSquare className={`h-4 w-4 ${latestDesign.status === 'rejected' ? 'text-red-700' : 'text-amber-700'}`} />
              <AlertTitle className={latestDesign.status === 'rejected' ? 'text-red-900' : 'text-amber-900'}>
                {latestDesign.status === 'rejected' ? 'Design Rejected' : 'Reviewer Feedback'}
              </AlertTitle>
              <AlertDescription className={latestDesign.status === 'rejected' ? 'text-red-800' : 'text-amber-800'}>
                {latestDesign.supervisorFeedback}
              </AlertDescription>
            </Alert>
          )}

          {latestDesign?.reviewComments && latestDesign.reviewComments.length > 0 && (
            <Card className="border-blue-200 bg-blue-50/30">
              <CardHeader>
                <CardTitle className="text-blue-900">Review Comments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {latestDesign.reviewComments.map((comment) => (
                  <div key={comment.id} className={`p-3 rounded border ${comment.resolved ? 'bg-green-50 border-green-200' : 'bg-white border-neutral-200'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm text-neutral-900">{getUserName(comment.author)}</span>
                      {comment.resolved && (
                        <Badge variant="outline" className="bg-green-100 text-green-800 border-green-200 text-xs">
                          Resolved
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-neutral-700">{comment.text}</p>
                    <p className="text-xs text-neutral-500 mt-2">{new Date(comment.createdAt).toLocaleString('en-US')}</p>
                    {comment.resolved && comment.resolvedBy && (
                      <p className="text-xs text-green-700 mt-1">
                        Resolved by {getUserName(comment.resolvedBy)} on {new Date(comment.resolvedAt!).toLocaleString('en-US')}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {latestDesign && latestDesign.validationResult && (
            <Card className={latestDesign.validationResult.passed ? 'border-green-200 bg-green-50/30' : 'border-red-200 bg-red-50/30'}>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  {latestDesign.validationResult.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600" />
                  )}
                  <CardTitle className={latestDesign.validationResult.passed ? 'text-green-900' : 'text-red-900'}>
                    {latestDesign.validationResult.passed ? 'Validation Successful' : 'Validation Failed'}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {latestDesign.validationResult.criticalErrors.length > 0 && (
                  <div>
                    <h4 className="flex items-center space-x-2 mb-2 text-red-900">
                      <AlertCircle className="h-4 w-4" />
                      <span>Critical Errors ({latestDesign.validationResult.criticalErrors.length})</span>
                    </h4>
                    <div className="space-y-2">
                      {latestDesign.validationResult.criticalErrors.map((error, idx) => (
                        <div key={idx} className="bg-white p-3 rounded border border-red-200">
                          <p className="text-sm text-neutral-900">{error.requirement}</p>
                          <p className="text-sm text-red-700 mt-1">{error.issue}</p>
                          {error.location && (
                            <p className="text-xs text-neutral-500 mt-1">Location: {error.location}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {latestDesign.validationResult.commonErrors.length > 0 && (
                  <div>
                    <h4 className="flex items-center space-x-2 mb-2 text-amber-900">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Common Errors ({latestDesign.validationResult.commonErrors.length})</span>
                    </h4>
                    <div className="space-y-2">
                      {latestDesign.validationResult.commonErrors.map((error, idx) => (
                        <div key={idx} className="bg-white p-3 rounded border border-amber-200">
                          <p className="text-sm text-neutral-900">{error.requirement}</p>
                          <p className="text-sm text-amber-700 mt-1">{error.issue}</p>
                          {error.location && (
                            <p className="text-xs text-neutral-500 mt-1">Location: {error.location}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {latestDesign.validationResult.minorErrors.length > 0 && (
                  <div>
                    <h4 className="flex items-center space-x-2 mb-2 text-neutral-700">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Minor Errors ({latestDesign.validationResult.minorErrors.length})</span>
                    </h4>
                    <div className="space-y-2">
                      {latestDesign.validationResult.minorErrors.map((error, idx) => (
                        <div key={idx} className="bg-white p-3 rounded border border-neutral-200">
                          <p className="text-sm text-neutral-900">{error.requirement}</p>
                          <p className="text-sm text-neutral-600 mt-1">{error.issue}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {latestDesign.validationResult.suggestions.length > 0 && (
                  <div>
                    <h4 className="mb-2 text-neutral-900">Suggestions</h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-neutral-700 bg-white p-3 rounded border border-neutral-200">
                      {latestDesign.validationResult.suggestions.map((suggestion, idx) => (
                        <li key={idx}>{suggestion}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {layer.designs.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Upload className="h-12 w-12 text-neutral-300 mx-auto mb-4" />
                <p className="text-neutral-500">
                  No versions uploaded yet.
                  {canUploadDesign && layer.requirementsFile && ' Save your first version to begin.'}
                </p>
              </CardContent>
            </Card>
          ) : null}
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Version History</CardTitle>
                  <CardDescription>Complete timeline of all saved versions</CardDescription>
                </div>
                {layer.designs.some(d => d.namedVersion) && (
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-neutral-600">Named Versions Only</span>
                    <Switch checked={showNamedOnly} onCheckedChange={setShowNamedOnly} />
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {layer.designs.length === 0 ? (
                <p className="text-center text-neutral-500 py-8">No version history available</p>
              ) : displayedDesigns.length === 0 ? (
                <p className="text-center text-neutral-500 py-8">No named versions yet</p>
              ) : (
                <div className="relative">
                  {/* Vertical Timeline Line */}
                  <div className="absolute left-[21px] top-0 bottom-0 w-0.5 bg-neutral-200" />
                  
                  <div className="space-y-6">
                    {[...displayedDesigns].reverse().map((design, index) => {
                      const uploader = users.find(u => u.id === design.uploadedBy);
                      const { date, time } = formatDateTime(design.uploadedAt);
                      const isApproved = design.status === 'approved';
                      const isNamed = !!design.namedVersion;
                      const isLatest = design.id === latestDesign?.id;
                      
                      return (
                        <div key={design.id} className="relative pl-12">
                          {/* Timeline Dot */}
                          <div className={`absolute left-[13px] w-[18px] h-[18px] rounded-full border-2 ${
                            isApproved 
                              ? 'bg-green-500 border-green-600' 
                              : isNamed 
                                ? 'bg-yellow-400 border-yellow-600'
                                : 'bg-white border-neutral-300'
                          }`}>
                            {isApproved && <CheckCircle2 className="h-3 w-3 text-white absolute top-0.5 left-0.5" />}
                            {isNamed && !isApproved && <Star className="h-3 w-3 text-white absolute top-0.5 left-0.5" />}
                          </div>
                          
                          <div className={`p-4 rounded-lg border ${
                            isLatest 
                              ? 'border-blue-300 bg-blue-50/50' 
                              : 'border-neutral-200 bg-white hover:bg-neutral-50'
                          }`}>
                            {/* Header */}
                            <div className="flex justify-between items-start mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  {isNamed && (
                                    <h4 className="text-neutral-900">{design.namedVersion}</h4>
                                  )}
                                  <Badge variant="outline" className="text-xs">
                                    Version {design.version}
                                  </Badge>
                                  {isLatest && (
                                    <Badge className="text-xs bg-blue-100 text-blue-800 border-blue-200">
                                      Current
                                    </Badge>
                                  )}
                                  {isApproved && (
                                    <Badge className="text-xs bg-green-100 text-green-800 border-green-200">
                                      <CheckCircle2 className="h-3 w-3 mr-1" />
                                      Approved
                                    </Badge>
                                  )}
                                  {design.status === 'in-review' && (
                                    <Badge className="text-xs bg-yellow-100 text-yellow-800 border-yellow-200">
                                      In Review
                                    </Badge>
                                  )}
                                  {design.status === 'rejected' && (
                                    <Badge variant="destructive" className="text-xs">
                                      Rejected
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-sm text-neutral-700 mt-1">{design.fileName}</p>
                              </div>
                              
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <button className="inline-flex items-center justify-center rounded-md text-sm transition-colors hover:bg-neutral-100 h-8 w-8 p-0">
                                    <MoreVertical className="h-4 w-4" />
                                  </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => setSelectedVersionForPreview(design)}>
                                    <Eye className="h-4 w-4 mr-2" />
                                    Open Version
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleRestoreVersion(design)}>
                                    <Clock className="h-4 w-4 mr-2" />
                                    Restore Version
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleNameVersion(design)}>
                                    <Star className="h-4 w-4 mr-2" />
                                    {design.namedVersion ? 'Rename Version' : 'Name Version'}
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  {latestDesign && design.id !== latestDesign.id && (
                                    <DropdownMenuItem onClick={() => handleCompareWithCurrent(design)}>
                                      <GitCompare className="h-4 w-4 mr-2" />
                                      Compare with Current
                                    </DropdownMenuItem>
                                  )}
                                  <DropdownMenuItem onClick={() => handleDownloadDesign(design)}>
                                    <Download className="h-4 w-4 mr-2" />
                                    Download
                                  </DropdownMenuItem>
                                  {canReview && (design.status === 'approved' || design.status === 'in-review') && (
                                    <>
                                      <DropdownMenuSeparator />
                                      <DropdownMenuItem 
                                        onClick={() => {
                                          // Check if this is an approved design
                                          const isApproved = design.status === 'approved';
                                          const dependentLayers = project.layers.filter(l => l.dependsOn === layer.id && l.status !== 'approved');
                                          
                                          let warningMessage = 'Are you sure you want to reject this design?';
                                          if (isApproved && dependentLayers.length > 0) {
                                            warningMessage += `\n\nWarning: ${dependentLayers.length} dependent layer${dependentLayers.length > 1 ? 's' : ''} (${dependentLayers.map(l => `Layer ${l.order}`).join(', ')}) will be locked again.`;
                                          }
                                          
                                          if (!confirm(warningMessage)) {
                                            return;
                                          }
                                          
                                          const feedback = prompt('Reason for rejection (optional):');
                                          if (feedback !== null) {
                                            handleRejectDesign(design.id, feedback || 'Rejected by supervisor');
                                          }
                                        }}
                                        className="text-red-600"
                                      >
                                        <XCircle className="h-4 w-4 mr-2" />
                                        Reject Design
                                      </DropdownMenuItem>
                                    </>
                                  )}
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>

                            {/* Version Note */}
                            {design.versionNote && (
                              <p className="text-sm text-neutral-600 mb-2 italic">"{design.versionNote}"</p>
                            )}

                            {/* Metadata */}
                            <div className="flex items-center gap-3 text-xs text-neutral-500 mb-2">
                              <span className="text-neutral-900">{uploader?.name}</span>
                              <span>•</span>
                              <span>{date}</span>
                              <span>��</span>
                              <span>{time}</span>
                            </div>

                            {/* Validation Summary */}
                            {design.validationResult && (
                              <div className="flex items-center gap-3 text-xs mt-2">
                                {design.validationResult.criticalErrors.length > 0 && (
                                  <span className="text-red-600">
                                    {design.validationResult.criticalErrors.length} critical error{design.validationResult.criticalErrors.length > 1 ? 's' : ''}
                                  </span>
                                )}
                                {design.validationResult.commonErrors.length > 0 && (
                                  <span className="text-amber-600">
                                    {design.validationResult.commonErrors.length} common error{design.validationResult.commonErrors.length > 1 ? 's' : ''}
                                  </span>
                                )}
                                {design.validationResult.passed && (
                                  <span className="text-green-600 flex items-center gap-1">
                                    <CheckCircle2 className="h-3 w-3" />
                                    All requirements met
                                  </span>
                                )}
                              </div>
                            )}

                            {/* Supervisor Feedback */}
                            {design.supervisorFeedback && (
                              <div className={`mt-3 p-2 rounded text-xs ${
                                design.status === 'rejected' 
                                  ? 'bg-red-50 border border-red-200' 
                                  : 'bg-amber-50 border border-amber-200'
                              }`}>
                                <p className={design.status === 'rejected' ? 'text-red-900' : 'text-amber-900'}>
                                  <strong>{design.status === 'rejected' ? 'Rejection Reason:' : 'Reviewer:'}</strong> {design.supervisorFeedback}
                                </p>
                              </div>
                            )}

                            {/* Review Action for Supervisor */}
                            {canReview && design.status === 'in-review' && (
                              <div className="mt-3">
                                <Button 
                                  size="sm" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openReviewDialog(design);
                                  }}
                                  className="bg-[#001E50] hover:bg-[#001E50]/90 w-full"
                                >
                                  <CheckCircle2 className="h-4 w-4 mr-2" />
                                  Review & Approve This Version
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {canUploadDesign && layer.requirementsFile && (
        <UploadDesignDialog
          open={isUploadDesignOpen}
          onOpenChange={setIsUploadDesignOpen}
          onUpload={handleDesignUpload}
          layer={layer}
          user={user}
          nextVersion={layer.designs.length + 1}
        />
      )}

      {user.role === 'supervisor' && (
        <>
          <UploadRequirementsDialog
            open={isUploadRequirementsOpen}
            onOpenChange={setIsUploadRequirementsOpen}
            onUpload={handleRequirementsUpload}
            layerId={layer.id}
            user={user}
          />
          {selectedDesignForReview && (
            <SupervisorReviewDialog
              open={reviewDialogOpen}
              onOpenChange={setReviewDialogOpen}
              design={selectedDesignForReview}
              layer={layer}
              onApprove={handleApproveDesign}
              onReject={handleRejectDesign}
              onRequestChanges={handleRequestChanges}
            />
          )}
          <EditLayerDialog
            open={isEditLayerOpen}
            onOpenChange={setIsEditLayerOpen}
            layer={layer}
            designers={users.filter(u => u.role === 'designer')}
            allLayers={project.layers}
            onUpdate={(updates) => {
              onLayerUpdate({ ...layer, ...updates });
              toast.success('Layer settings updated');
            }}
          />
        </>
      )}

      {compareDesign1 && compareDesign2 && (
        <DesignComparisonDialog
          open={designComparisonOpen}
          onOpenChange={setDesignComparisonOpen}
          oldFileName={layer.designs.find(d => d.id === compareDesign1)?.fileName || ''}
          newFileName={layer.designs.find(d => d.id === compareDesign2)?.fileName || ''}
          changes={getComparisonChanges()}
        />
      )}

      {latestDesign && layer.requirementsFile && (
        <RequirementsComparisonDialog
          open={requirementsComparisonOpen}
          onOpenChange={setRequirementsComparisonOpen}
          requirements={mockRequirementsPDF}
          design={getDesignDataByFileName(latestDesign.fileName)}
          requirementsFileName={layer.requirementsFile.name}
          designFileName={latestDesign.fileName}
        />
      )}
    </div>
  );
}
