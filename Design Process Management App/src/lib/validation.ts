import { ValidationResult, RequirementFile } from '../types';

export const simulateAIValidation = (
  fileName: string,
  requirements: RequirementFile,
  layerId?: string
): ValidationResult => {
  // Simulate AI validation based on filename for demo
  // In real app, this would call an AI service
  
  // Layer 3 (Window Regulator System) should always pass for demo purposes
  if (layerId === 'layer-auto-3') {
    return {
      passed: true,
      criticalErrors: [],
      commonErrors: [],
      minorErrors: [],
      suggestions: [
        'Pinch protection system meets ECE R21 requirements',
        'Lift speed optimized at 95 mm/s',
        'Emergency lowering mechanism successfully integrated',
        'All requirements fulfilled - ready for approval'
      ]
    };
  }
  
  // Check if filename indicates it should pass or fail (for demo purposes)
  const lowerFileName = fileName.toLowerCase();
  
  // Files with "korrekt", "richtig", "gut" or "v3" pass validation
  if (lowerFileName.includes('korrekt') || lowerFileName.includes('richtig') || 
      lowerFileName.includes('gut') || lowerFileName.includes('v3') || 
      lowerFileName.includes('final')) {
    return {
      passed: true,
      criticalErrors: [],
      commonErrors: [],
      minorErrors: [],
      suggestions: [
        'Design entspricht allen Anforderungen',
        'Erwägen Sie eine Optimierung der Geometrie für bessere Fertigbarkeit',
        'Materialstärken könnten für Gewichtsreduzierung optimiert werden'
      ]
    };
  }
  
  // Files with "fehler", "falsch", "v1" fail with critical errors
  if (lowerFileName.includes('fehler') || lowerFileName.includes('falsch') || 
      lowerFileName.includes('v1') || lowerFileName.includes('entwurf')) {
    return {
      passed: false,
      criticalErrors: [
        {
          category: 'critical',
          requirement: requirements.criticalRequirements[0] || 'Abmessungen',
          issue: 'Abmessungen weichen von den Anforderungen ab',
          location: 'Hauptgeometrie'
        }
      ],
      commonErrors: [
        {
          category: 'common',
          requirement: requirements.commonRequirements[0] || 'Oberflächenbehandlung',
          issue: 'Spezifikation der Oberflächenbehandlung fehlt',
          location: 'Material-Eigenschaften'
        }
      ],
      minorErrors: [],
      suggestions: [
        'Korrigieren Sie die Hauptabmessungen gemäß Requirements',
        'Fügen Sie Details zur Oberflächenbehandlung hinzu',
        'Führen Sie eine vollständige Anforderungsprüfung durch'
      ]
    };
  }
  
  // Default: random behavior for other files
  const random = Math.random();
  
  if (random > 0.7) {
    // Validation passed
    return {
      passed: true,
      criticalErrors: [],
      commonErrors: [],
      minorErrors: [],
      suggestions: [
        'Design entspricht allen Anforderungen',
        'Erwägen Sie eine Optimierung der Geometrie für bessere Fertigbarkeit',
        'Materialstärken könnten für Gewichtsreduzierung optimiert werden'
      ]
    };
  } else if (random > 0.4) {
    // Some common errors
    return {
      passed: false,
      criticalErrors: [],
      commonErrors: [
        {
          category: 'common',
          requirement: requirements.commonRequirements[0] || 'Materialspezifikation',
          issue: 'Materialspezifikation unvollständig oder fehlend',
          location: 'Material-Eigenschaften'
        }
      ],
      minorErrors: [
        {
          category: 'minor',
          requirement: requirements.minorRequirements[0] || 'Ästhetik',
          issue: 'Kleinere ästhetische Verbesserungen empfohlen',
          location: 'Oberflächengestaltung'
        }
      ],
      suggestions: [
        'Fügen Sie vollständige Materialspezifikationen hinzu',
        'Überprüfen Sie die technischen Zeichnungen auf Vollständigkeit'
      ]
    };
  } else {
    // Critical errors
    return {
      passed: false,
      criticalErrors: [
        {
          category: 'critical',
          requirement: requirements.criticalRequirements[0] || 'Abmessungen',
          issue: 'Abmessungen weichen von den Anforderungen ab',
          location: 'Hauptgeometrie'
        }
      ],
      commonErrors: [
        {
          category: 'common',
          requirement: requirements.commonRequirements[0] || 'Oberflächenbehandlung',
          issue: 'Spezifikation der Oberflächenbehandlung fehlt',
          location: 'Material-Eigenschaften'
        }
      ],
      minorErrors: [],
      suggestions: [
        'Korrigieren Sie die Hauptabmessungen gemäß Requirements',
        'Fügen Sie Details zur Oberflächenbehandlung hinzu',
        'Führen Sie eine vollständige Anforderungsprüfung durch'
      ]
    };
  }
};
