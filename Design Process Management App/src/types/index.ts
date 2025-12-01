export type UserRole = 'designer' | 'supervisor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdBy: string;
  createdAt: string;
  lastModified: string;
  lastModifiedBy: string;
  status: 'active' | 'completed' | 'on-hold';
  currentVersion: string; // e.g., "v3.2"
  pendingAction?: string; // e.g., "Requires Your Approval", "Awaiting Design Upload"
  layers: Layer[];
  assignedDesigners: string[];
  deadline?: string; // ISO date string
}

export interface Layer {
  id: string;
  projectId: string;
  name: string;
  description: string;
  order: number;
  status: 'locked' | 'in-progress' | 'in-review' | 'approved';
  requirementsFile?: RequirementFile;
  dependsOn?: string; // ID of previous layer
  designs: Design[];
  assignedTo?: string; // Designer ID assigned to this layer
  deadline?: string; // ISO date string
  priority?: 'low' | 'medium' | 'high';
}

export interface RequirementFile {
  id: string;
  name: string;
  uploadedAt: string;
  uploadedBy: string;
  url: string;
  criticalRequirements: string[];
  commonRequirements: string[];
  minorRequirements: string[];
}

export interface Design {
  id: string;
  layerId: string;
  fileName: string;
  uploadedBy: string;
  uploadedAt: string;
  version: number;
  versionNote?: string; // User-provided description of this version
  namedVersion?: string; // Custom name for important versions (e.g., "Board Review Version")
  status: 'pending-validation' | 'validated' | 'rejected' | 'approved' | 'in-review';
  validationResult?: ValidationResult;
  overrideConfirmed?: boolean;
  supervisorFeedback?: string;
  reviewComments?: ReviewComment[];
  fileUrl?: string; // For download simulation
}

export interface ReviewComment {
  id: string;
  text: string;
  author: string;
  createdAt: string;
  resolved: boolean;
  resolvedBy?: string;
  resolvedAt?: string;
}

export interface ValidationResult {
  passed: boolean;
  criticalErrors: ValidationError[];
  commonErrors: ValidationError[];
  minorErrors: ValidationError[];
  suggestions: string[];
}

export interface ValidationError {
  category: 'critical' | 'common' | 'minor';
  requirement: string;
  issue: string;
  location?: string;
}
