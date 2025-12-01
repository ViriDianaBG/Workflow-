// Mock PDF content structures for demonstration

export interface PDFRequirement {
  parameter: string;
  specification: string;
  tolerance: string;
  priority: 'critical' | 'common' | 'minor';
}

export interface PDFDesignData {
  parameter: string;
  actualValue: string;
  status: 'compliant' | 'non-compliant' | 'missing';
}

export const mockRequirementsPDF: PDFRequirement[] = [
  {
    parameter: 'Outer Dimensions',
    specification: '480mm x 450mm',
    tolerance: '±5mm',
    priority: 'critical'
  },
  {
    parameter: 'Material Thickness',
    specification: '2.5mm',
    tolerance: '±0.2mm',
    priority: 'critical'
  },
  {
    parameter: 'Load Capacity',
    specification: '120kg',
    tolerance: 'min.',
    priority: 'critical'
  },
  {
    parameter: 'Foam Density',
    specification: '50kg/m³',
    tolerance: 'min.',
    priority: 'common'
  },
  {
    parameter: 'Surface Treatment',
    specification: 'Powder coating RAL 9016',
    tolerance: 'exact',
    priority: 'common'
  },
  {
    parameter: 'Edge Radius',
    specification: '3mm',
    tolerance: '±1mm',
    priority: 'minor'
  },
  {
    parameter: 'Weight',
    specification: '2.8kg',
    tolerance: '±0.3kg',
    priority: 'minor'
  }
];

// Design with errors
export const mockDesignPDF_Error: PDFDesignData[] = [
  {
    parameter: 'Outer Dimensions',
    actualValue: '475mm x 450mm',
    status: 'non-compliant' // Outside tolerance
  },
  {
    parameter: 'Material Thickness',
    actualValue: '2.3mm',
    status: 'non-compliant' // Outside tolerance
  },
  {
    parameter: 'Load Capacity',
    actualValue: '115kg',
    status: 'non-compliant' // Below minimum
  },
  {
    parameter: 'Foam Density',
    actualValue: 'Not specified',
    status: 'missing'
  },
  {
    parameter: 'Surface Treatment',
    actualValue: 'Powder coating RAL 9016',
    status: 'compliant'
  },
  {
    parameter: 'Edge Radius',
    actualValue: '2.5mm',
    status: 'compliant'
  },
  {
    parameter: 'Weight',
    actualValue: '2.9kg',
    status: 'compliant'
  }
];

// Correct design
export const mockDesignPDF_Correct: PDFDesignData[] = [
  {
    parameter: 'Outer Dimensions',
    actualValue: '481mm x 449mm',
    status: 'compliant'
  },
  {
    parameter: 'Material Thickness',
    actualValue: '2.6mm',
    status: 'compliant'
  },
  {
    parameter: 'Load Capacity',
    actualValue: '125kg',
    status: 'compliant'
  },
  {
    parameter: 'Foam Density',
    actualValue: '52kg/m³',
    status: 'compliant'
  },
  {
    parameter: 'Surface Treatment',
    actualValue: 'Powder coating RAL 9016',
    status: 'compliant'
  },
  {
    parameter: 'Edge Radius',
    actualValue: '3.2mm',
    status: 'compliant'
  },
  {
    parameter: 'Weight',
    actualValue: '2.7kg',
    status: 'compliant'
  }
];

// Optimized design (Version 3)
export const mockDesignPDF_Optimized: PDFDesignData[] = [
  {
    parameter: 'Outer Dimensions',
    actualValue: '480mm x 450mm',
    status: 'compliant'
  },
  {
    parameter: 'Material Thickness',
    actualValue: '2.5mm',
    status: 'compliant'
  },
  {
    parameter: 'Load Capacity',
    actualValue: '130kg',
    status: 'compliant'
  },
  {
    parameter: 'Foam Density',
    actualValue: '55kg/m³',
    status: 'compliant'
  },
  {
    parameter: 'Surface Treatment',
    actualValue: 'Powder coating RAL 9016',
    status: 'compliant'
  },
  {
    parameter: 'Edge Radius',
    actualValue: '3mm',
    status: 'compliant'
  },
  {
    parameter: 'Weight',
    actualValue: '2.5kg',
    status: 'compliant'
  }
];

export interface DesignChange {
  parameter: string;
  oldValue: string;
  newValue: string;
  changeType: 'modified' | 'added' | 'removed' | 'unchanged';
}

// Compare between Version 1 (Error) and Version 2 (Correct)
export const compareDesigns = (oldDesign: PDFDesignData[], newDesign: PDFDesignData[]): DesignChange[] => {
  const changes: DesignChange[] = [];
  
  // Create a map for quick lookup
  const oldMap = new Map(oldDesign.map(d => [d.parameter, d.actualValue]));
  const newMap = new Map(newDesign.map(d => [d.parameter, d.actualValue]));
  
  // Check all parameters from both designs
  const allParameters = new Set([...oldMap.keys(), ...newMap.keys()]);
  
  allParameters.forEach(param => {
    const oldValue = oldMap.get(param);
    const newValue = newMap.get(param);
    
    if (!oldValue && newValue) {
      changes.push({
        parameter: param,
        oldValue: '',
        newValue: newValue,
        changeType: 'added'
      });
    } else if (oldValue && !newValue) {
      changes.push({
        parameter: param,
        oldValue: oldValue,
        newValue: '',
        changeType: 'removed'
      });
    } else if (oldValue !== newValue) {
      changes.push({
        parameter: param,
        oldValue: oldValue || '',
        newValue: newValue || '',
        changeType: 'modified'
      });
    } else {
      changes.push({
        parameter: param,
        oldValue: oldValue || '',
        newValue: newValue || '',
        changeType: 'unchanged'
      });
    }
  });
  
  return changes;
};

export const getDesignDataByFileName = (fileName: string): PDFDesignData[] => {
  const lowerFileName = fileName.toLowerCase();
  
  if (lowerFileName.includes('error') || lowerFileName.includes('wrong') || 
      lowerFileName.includes('draft_v1') || lowerFileName.includes('draft.pdf') ||
      lowerFileName.includes('fehler') || lowerFileName.includes('falsch') || 
      lowerFileName.includes('entwurf')) {
    return mockDesignPDF_Error;
  }
  
  if (lowerFileName.includes('optimized') || lowerFileName.includes('v3') || 
      lowerFileName.includes('final') || lowerFileName.includes('optimiert')) {
    return mockDesignPDF_Optimized;
  }
  
  return mockDesignPDF_Correct;
};
