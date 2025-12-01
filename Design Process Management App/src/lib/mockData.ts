import { User, Project, Layer, Design, ValidationResult } from '../types';

/**
 * ============================================
 * MOCK DATA MODULE
 * ============================================
 * 
 * ⚠️ IMPORTANT: This file contains DEMO DATA for presentations!
 * 
 * For backend integration:
 * 1. Remove these imports in App.tsx and other components
 * 2. Replace with API calls (see BACKEND.md)
 * 3. This file can be kept for demo branch
 * 
 * The data here represents:
 * - 3 demo users (1 Supervisor, 2 Designers)
 * - 2 automotive projects (Car Door, SUV Tailgate)
 * - Complete layers with designs and validation results
 */

/**
 * Demo users for presentations
 * 
 * Login credentials (password: any in demo mode):
 * - thomas.becker@company.com (Supervisor)
 * - sarah.klein@company.com (Designer)
 * - michael.wagner@company.com (Designer)
 * 
 * TODO: Replace with GET /api/users
 */
export const mockUsers: User[] = [
  {
    id: '4',
    name: 'Thomas Becker',
    email: 'thomas.becker@company.com',
    role: 'supervisor'
  },
  {
    id: '5',
    name: 'Sarah Klein',
    email: 'sarah.klein@company.com',
    role: 'designer'
  },
  {
    id: '6',
    name: 'Michael Wagner',
    email: 'michael.wagner@company.com',
    role: 'designer'
  }
];

/**
 * Demo projects with complete layers and designs
 * 
 * Project 1: Premium Sedan Car Door (3 layers, various statuses)
 * Project 2: SUV Tailgate Assembly (2 layers, different complexity)
 * 
 * TODO: Replace with GET /api/projects
 */
export const mockProjects: Project[] = [
  {
    id: 'proj-6',
    name: 'Premium Sedan Car Door Series E',
    description: 'Car door development for Premium Sedan Series E with focus on safety, sound insulation and design integration.',
    createdBy: '4',
    createdAt: '2025-10-28T08:00:00Z',
    lastModified: '2025-10-30T09:15:00Z',
    lastModifiedBy: '4',
    currentVersion: 'v1.2',
    pendingAction: 'Layer 3 Ready for Upload',
    status: 'active',
    assignedDesigners: ['5', '6'],
    layers: [],
    deadline: '2025-12-31T23:59:59Z'
  },
  {
    id: 'proj-7',
    name: 'SUV Tailgate Assembly X7',
    description: 'Tailgate design for SUV X7 with electric opening mechanism and hands-free access.',
    createdBy: '4',
    createdAt: '2025-10-20T10:00:00Z',
    lastModified: '2025-10-28T16:20:00Z',
    lastModifiedBy: '6',
    currentVersion: 'v1.0',
    pendingAction: 'Awaiting Design Upload',
    status: 'active',
    assignedDesigners: ['6'],
    layers: [],
    deadline: '2025-12-20T23:59:59Z'
  }
];

/**
 * Demo layers with designs and validation results
 * 
 * Layer 1-5: Premium Sedan Car Door (3 layers, various statuses)
 * Layer 6-7: SUV Tailgate Assembly (2 layers, different complexity)
 * 
 * TODO: Replace with GET /api/layers
 */
export const mockLayers: Layer[] = [
  // Automotive project layers
  {
    id: 'layer-auto-1',
    projectId: 'proj-6',
    name: 'Outer Door Panel',
    description: 'Aerodynamically optimized outer panel made of aluminum with integrated reinforcement ribs for stability',
    order: 1,
    status: 'approved',
    assignedTo: '5',
    deadline: '2025-11-15T23:59:59Z',
    priority: 'high',
    requirementsFile: {
      id: 'req-auto-1',
      name: 'requirements_door_outer_panel.pdf',
      uploadedAt: '2025-10-28T09:00:00Z',
      uploadedBy: '4',
      url: '#',
      criticalRequirements: [
        'Sheet thickness 0.8mm ±0.05mm Aluminum 5182',
        'Side impact protection per ECE R11 (50 km/h)',
        'Gap dimension to body max. 3.5mm ±0.3mm'
      ],
      commonRequirements: [
        'Corrosion protection cataphoresis coating',
        'Integrated rib structure for torsional rigidity',
        'Aerodynamic cW value contribution max. 0.012'
      ],
      minorRequirements: [
        'Implement "Emotional Flow" design language',
        'Surface quality Class A'
      ]
    },
    designs: [
      {
        id: 'design-auto-1-v1',
        layerId: 'layer-auto-1',
        fileName: 'door_outer_panel_v1_initial.pdf',
        uploadedBy: '5',
        uploadedAt: '2025-10-25T10:00:00Z',
        version: 1,
        versionNote: 'Initial design draft with basic dimensions and material specifications.',
        status: 'rejected',
        validationResult: {
          passed: false,
          criticalErrors: [
            {
              category: 'critical',
              requirement: 'Gap dimension to body max. 3.5mm ±0.3mm',
              issue: 'Gap dimension specified as 4.2mm - exceeds maximum by 0.7mm',
              location: 'Door edge dimensions'
            }
          ],
          commonErrors: [],
          minorErrors: [
            {
              category: 'minor',
              requirement: 'Implement "Emotional Flow" design language',
              issue: 'Design language not clearly visible in current iteration',
              location: 'Overall design'
            }
          ],
          suggestions: ['Reduce gap dimensions', 'Review design language guidelines']
        },
        fileUrl: '#download-door_outer_panel_v1_initial.pdf'
      },
      {
        id: 'design-auto-1-v2',
        layerId: 'layer-auto-1',
        fileName: 'door_outer_panel_v2_revised.pdf',
        uploadedBy: '5',
        uploadedAt: '2025-10-27T14:30:00Z',
        version: 2,
        versionNote: 'Revised gap dimensions to 3.3mm. Updated design language integration.',
        status: 'approved',
        validationResult: {
          passed: true,
          criticalErrors: [],
          commonErrors: [],
          minorErrors: [],
          suggestions: ['Gap dimensions now within tolerance', 'Design language improved']
        },
        fileUrl: '#download-door_outer_panel_v2_revised.pdf'
      },
      {
        id: 'design-auto-1-v3',
        layerId: 'layer-auto-1',
        fileName: 'door_outer_panel_v3_final.pdf',
        uploadedBy: '5',
        uploadedAt: '2025-10-29T11:00:00Z',
        version: 3,
        versionNote: 'Final optimization: Sheet thickness 0.8mm confirmed, gap dimensions 3.2mm, crash simulation passed with 15% safety margin.',
        status: 'approved',
        validationResult: {
          passed: true,
          criticalErrors: [],
          commonErrors: [],
          minorErrors: [],
          suggestions: ['Design meets all critical requirements', 'Aerodynamic optimization successful', 'Ready for production']
        },
        fileUrl: '#download-door_outer_panel_v3_final.pdf'
      }
    ]
  },
  {
    id: 'layer-auto-2',
    projectId: 'proj-6',
    name: 'Inner Door Structure',
    description: 'Load-bearing structure made of high-strength steel with integrated crash elements',
    order: 2,
    status: 'approved',
    dependsOn: 'layer-auto-1',
    assignedTo: '5',
    deadline: '2025-11-25T23:59:59Z',
    priority: 'high',
    requirementsFile: {
      id: 'req-auto-2',
      name: 'requirements_door_inner_structure.pdf',
      uploadedAt: '2025-10-28T09:15:00Z',
      uploadedBy: '4',
      url: '#',
      criticalRequirements: [
        'High-strength steel min. 800 MPa tensile strength',
        'Side impact beam per FMVSS 214 (54 km/h)',
        'Door hinge mounting points with M10 thread'
      ],
      commonRequirements: [
        'Weight max. 8.5 kg',
        'Anti-corrosion coating hot-dip galvanized',
        'Assembly-friendly geometry'
      ],
      minorRequirements: [
        'Integrated cable routing',
        'Sound insulation mat brackets'
      ]
    },
    designs: [
      {
        id: 'design-auto-2-v1',
        layerId: 'layer-auto-2',
        fileName: 'door_inner_structure_v1_initial.pdf',
        uploadedBy: '5',
        uploadedAt: '2025-10-26T09:00:00Z',
        version: 1,
        versionNote: 'Initial structural design with basic crash elements.',
        status: 'rejected',
        validationResult: {
          passed: false,
          criticalErrors: [
            {
              category: 'critical',
              requirement: 'High-strength steel min. 800 MPa tensile strength',
              issue: 'Material specification not clearly indicated in drawing',
              location: 'Material stamp missing'
            }
          ],
          commonErrors: [
            {
              category: 'common',
              requirement: 'Weight max. 8.5 kg',
              issue: 'Current weight: 10.1 kg - exceeds by 1.6 kg',
              location: 'Overall structure'
            },
            {
              category: 'common',
              requirement: 'Assembly-friendly geometry',
              issue: 'Mounting points not accessible with standard tools',
              location: 'Lower mounting bracket'
            }
          ],
          minorErrors: [],
          suggestions: [
            'Add material stamp',
            'Significant weight reduction required',
            'Review mounting point accessibility'
          ]
        },
        fileUrl: '#download-door_inner_structure_v1_initial.pdf'
      },
      {
        id: 'design-auto-2-v2',
        layerId: 'layer-auto-2',
        fileName: 'door_inner_structure_v2_optimized.pdf',
        uploadedBy: '5',
        uploadedAt: '2025-10-28T11:15:00Z',
        version: 2,
        versionNote: 'Weight optimized to 9.2kg through topology optimization. Mounting points revised for better accessibility.',
        status: 'rejected',
        validationResult: {
          passed: false,
          criticalErrors: [
            {
              category: 'critical',
              requirement: 'High-strength steel min. 800 MPa tensile strength',
              issue: 'Material specification not clearly indicated in drawing',
              location: 'Material stamp missing'
            }
          ],
          commonErrors: [
            {
              category: 'common',
              requirement: 'Weight max. 8.5 kg',
              issue: 'Current weight: 9.2 kg - exceeds by 0.7 kg',
              location: 'Overall structure'
            }
          ],
          minorErrors: [],
          suggestions: [
            'Add material stamp',
            'Further weight optimization needed',
            'Mounting point accessibility improved'
          ]
        },
        fileUrl: '#download-door_inner_structure_v2_optimized.pdf'
      },
      {
        id: 'design-auto-2-v3',
        layerId: 'layer-auto-2',
        fileName: 'door_inner_structure_v3_review.pdf',
        uploadedBy: '5',
        uploadedAt: '2025-10-29T14:30:00Z',
        version: 3,
        versionNote: 'Material stamp added. Weight still 9.2kg but supervisor approved override due to safety requirements.',
        status: 'approved',
        validationResult: {
          passed: false,
          criticalErrors: [],
          commonErrors: [
            {
              category: 'common',
              requirement: 'Weight max. 8.5 kg',
              issue: 'Current weight: 9.2 kg - exceeds by 0.7 kg',
              location: 'Overall structure'
            }
          ],
          minorErrors: [],
          suggestions: [
            'Weight slightly exceeds target but crash safety improved',
            'Override approved due to safety vs. weight trade-off'
          ]
        },
        overrideConfirmed: true,
        reviewComments: [
          {
            id: 'comment-auto-2-1',
            text: 'Material specification now correct. Weight issue remains but crash test results show 20% improvement. Override approved - safety takes priority.',
            author: '4',
            createdAt: '2025-10-29T15:00:00Z',
            resolved: true
          }
        ],
        fileUrl: '#download-door_inner_structure_v3_review.pdf'
      }
    ]
  },
  {
    id: 'layer-auto-3',
    projectId: 'proj-6',
    name: 'Window Regulator System',
    description: 'Electric window regulator with pinch protection',
    order: 3,
    status: 'in-progress',
    dependsOn: 'layer-auto-2',
    assignedTo: '5',
    deadline: '2025-12-05T23:59:59Z',
    priority: 'medium',
    requirementsFile: {
      id: 'req-auto-3',
      name: 'requirements_window_regulator.pdf',
      uploadedAt: '2025-10-28T09:30:00Z',
      uploadedBy: '4',
      url: '#',
      criticalRequirements: [
        'Pinch protection from 100N per ECE R21',
        'Lift speed 80-120 mm/s',
        'Emergency lowering during crash (electronically triggered)'
      ],
      commonRequirements: [
        'Operating noise max. 50 dB(A)',
        'Service life min. 50,000 cycles',
        'Cable drive stainless steel rust-free'
      ],
      minorRequirements: [
        'One-touch function compatible',
        'Assembly without special tools'
      ]
    },
    designs: []
  },
  {
    id: 'layer-auto-4',
    projectId: 'proj-6',
    name: 'Door Trim Panel',
    description: 'Interior trim with armrest panel and leather covering',
    order: 4,
    status: 'locked',
    dependsOn: 'layer-auto-3',
    assignedTo: '5',
    deadline: '2025-12-15T23:59:59Z',
    priority: 'medium',
    requirementsFile: {
      id: 'req-auto-4',
      name: 'requirements_door_trim.pdf',
      uploadedAt: '2025-10-28T09:45:00Z',
      uploadedBy: '4',
      url: '#',
      criticalRequirements: [
        'Head impact protection per ECE R21 (HIC < 1000)',
        'Fastening min. 8 clip connections',
        'Speaker opening Ø165mm ±2mm'
      ],
      commonRequirements: [
        'Nappa leather color Mocha Brown (RAL 8000 base)',
        'Ambient lighting 64-color RGB',
        'Armrest cover abrasion-resistant (50,000 cycles)'
      ],
      minorRequirements: [
        'Soft-touch surfaces at contact points',
        'Two-row decorative stitching'
      ]
    },
    designs: []
  },
  {
    id: 'layer-auto-5',
    projectId: 'proj-6',
    name: 'Door Lock & Latch Assembly',
    description: 'Electric door lock with anti-theft protection and central locking',
    order: 5,
    status: 'locked',
    dependsOn: 'layer-auto-2',
    assignedTo: '5',
    deadline: '2025-12-20T23:59:59Z',
    priority: 'high',
    requirementsFile: {
      id: 'req-auto-5',
      name: 'requirements_door_lock.pdf',
      uploadedAt: '2025-10-28T10:00:00Z',
      uploadedBy: '4',
      url: '#',
      criticalRequirements: [
        'Anti-theft protection Class 3 per VdS',
        'Crash safety prevents opening on impact',
        'Emergency release mechanical from inside/outside'
      ],
      commonRequirements: [
        'Keyless entry NFC interface',
        'Operating temperature -40°C to +85°C',
        'Service life min. 100,000 cycles'
      ],
      minorRequirements: [
        'Quiet locking operation',
        'LED status indicator integrable'
      ]
    },
    designs: []
  },
  // SUV Tailgate Project Layers
  {
    id: 'layer-suv-1',
    projectId: 'proj-7',
    name: 'Tailgate Outer Shell',
    description: 'Lightweight outer shell with integrated spoiler',
    order: 1,
    status: 'in-progress',
    assignedTo: '6',
    deadline: '2025-11-30T23:59:59Z',
    priority: 'high',
    requirementsFile: {
      id: 'req-suv-1',
      name: 'requirements_tailgate_shell.pdf',
      uploadedAt: '2025-10-20T10:30:00Z',
      uploadedBy: '4',
      url: '#',
      criticalRequirements: [
        'Aluminum alloy 6061-T6 sheet thickness 1.2mm ±0.1mm',
        'Integrated spoiler aerodynamically optimized',
        'Gap dimension to body max. 4.0mm ±0.5mm'
      ],
      commonRequirements: [
        'Weight max. 12 kg',
        'Corrosion protection anodized coating',
        'Surface quality Class A'
      ],
      minorRequirements: [
        'Chrome accent line integration',
        'Camera housing preparation'
      ]
    },
    designs: []
  },
  {
    id: 'layer-suv-2',
    projectId: 'proj-7',
    name: 'Electric Opening Mechanism',
    description: 'Electric actuator for hands-free opening',
    order: 2,
    status: 'locked',
    dependsOn: 'layer-suv-1',
    assignedTo: '6',
    deadline: '2025-12-10T23:59:59Z',
    priority: 'high',
    requirementsFile: {
      id: 'req-suv-2',
      name: 'requirements_electric_mechanism.pdf',
      uploadedAt: '2025-10-20T10:45:00Z',
      uploadedBy: '4',
      url: '#',
      criticalRequirements: [
        'Opening force max. 50N per ECE R11',
        'Hands-free sensor detection range 50-150cm',
        'Emergency manual opening mechanism'
      ],
      commonRequirements: [
        'Operating speed 150-200mm/s',
        'Operating noise max. 55 dB(A)',
        'Service life min. 50,000 cycles'
      ],
      minorRequirements: [
        'Soft-close function',
        'Adjustable opening height'
      ]
    },
    designs: []
  }
];

// Link layers to projects
mockProjects.forEach(project => {
  project.layers = mockLayers.filter(layer => layer.projectId === project.id);
});