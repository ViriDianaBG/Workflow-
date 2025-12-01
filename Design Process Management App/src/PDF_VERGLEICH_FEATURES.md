# PDF-Vergleichssystem - Technische Dokumentation

## Übersicht

Das System simuliert PDF-Inhalte als strukturierte Daten und bietet zwei Hauptvergleichsfunktionen:

## 1. Requirements vs. Design Analyse

### Zweck
Automatischer Abgleich zwischen Requirements-Dokument und Design-Spezifikationen

### Funktionsweise
- **Eingabe:** Requirements PDF + Design PDF
- **Ausgabe:** Detaillierte Compliance-Tabelle
- **Zugriff:** Requirements-Tab → "Mit aktuellem Design vergleichen"

### Darstellung

| Status | Farbe | Bedeutung |
|--------|-------|-----------|
| ✓ Erfüllt | Grün | Requirement vollständig erfüllt |
| ✗ Fehler | Rot | Requirement nicht erfüllt (Abweichung) |
| ⚠ Fehlend | Gelb | Parameter nicht im Design angegeben |

### Beispiel-Ausgabe

```
Parameter: Außenabmessungen
Requirement: 480mm x 450mm (±5mm)
Design-Wert: 475mm x 450mm
Status: ✗ Nicht erfüllt (außerhalb Toleranz)
```

### Prioritäts-Kennzeichnung
- **Kritisch** (Rot): Muss erfüllt sein
- **Häufig** (Gelb): Wichtig, aber nicht kritisch
- **Nebensächlich** (Grau): Optional/Empfehlung

## 2. Design-Versionen Vergleich

### Zweck
Diff-Ansicht zwischen zwei Design-Versionen (wie Git diff)

### Funktionsweise
- **Eingabe:** Design Version A + Design Version B
- **Ausgabe:** Parameter-by-Parameter Vergleich
- **Zugriff:** Designs-Tab → Versionen auswählen → "Vergleich anzeigen"

### Änderungstypen

| Typ | Farbe | Darstellung | Bedeutung |
|-----|-------|-------------|-----------|
| Geändert | Blau | ~~alter Wert~~ → neuer Wert | Parameter wurde modifiziert |
| Neu | Grün | — → neuer Wert | Parameter hinzugefügt |
| Entfernt | Rot | alter Wert → — | Parameter gelöscht |
| Unverändert | Neutral | gleicher Wert | Keine Änderung |

### Beispiel-Vergleich

```
Außenabmessungen:  481mm x 449mm  →  480mm x 450mm  [Geändert]
Gewicht:           2.7kg          →  2.5kg          [Geändert]
Belastbarkeit:     125kg          →  130kg          [Geändert]
```

### Statistik
- Anzahl geänderter Parameter
- Anzahl hinzugefügter Parameter
- Anzahl entfernter Parameter

## PDF-Simulation

### Dateistruktur

```typescript
// Requirements
{
  parameter: "Materialstärke",
  specification: "2.5mm",
  tolerance: "±0.2mm",
  priority: "critical"
}

// Design
{
  parameter: "Materialstärke",
  actualValue: "2.6mm",
  status: "compliant"
}
```

### Mock-Daten

**Requirements PDF enthält:**
- Außenabmessungen: 480mm x 450mm (±5mm)
- Materialstärke: 2.5mm (±0.2mm)
- Belastbarkeit: min. 120kg
- Schaumstoffdichte: min. 50kg/m³
- Oberflächenbehandlung: Pulverbeschichtung RAL 9016
- Kantenradius: 3mm (±1mm)
- Gewicht: 2.8kg (±0.3kg)

**Design-Varianten:**

1. **Fehler-Version** (sitzflaeche_entwurf_fehler.pdf):
   - Außenabmessungen: 475mm ❌ (außerhalb Toleranz)
   - Materialstärke: 2.3mm ❌ (zu dünn)
   - Belastbarkeit: 115kg ❌ (unter Minimum)
   - Schaumstoffdichte: Nicht spezifiziert ⚠

2. **Korrekte Version** (sitzflaeche_korrekt_v2.pdf):
   - Alle Requirements erfüllt ✓
   - Konservative Werte

3. **Optimierte Version** (sitzflaeche_final_optimiert_v3.pdf):
   - Alle Requirements erfüllt ✓
   - Gewichtsreduzierung: 2.7kg → 2.5kg
   - Verbesserte Belastbarkeit: 125kg → 130kg

## Automatische Validierung

### Namensbasierte Erkennung

Das System erkennt anhand des Dateinamens, welche Mock-Daten verwendet werden:

- `fehler`, `falsch`, `entwurf` → Fehler-Version
- `korrekt`, `richtig`, `v2` → Korrekte Version
- `optimiert`, `final`, `v3` → Optimierte Version

### KI-Simulation

```javascript
if (fileName.includes('fehler')) {
  return {
    passed: false,
    criticalErrors: [...],
    commonErrors: [...],
    suggestions: [...]
  };
}
```

## Benutzer-Workflows

### Workflow 1: Requirements-Check
1. Designer lädt Design hoch
2. System vergleicht automatisch mit Requirements
3. Validierungsergebnis wird angezeigt
4. Supervisor kann detaillierten Vergleich aufrufen
5. Genehmigung oder Feedback-Request

### Workflow 2: Versions-Vergleich
1. Designer arbeitet an Version 2
2. Vor Upload: Vergleich v1 vs. v2 simulieren
3. Nach Upload: Änderungen in History sichtbar
4. Team sieht welche Parameter geändert wurden

### Workflow 3: Iterative Verbesserung
1. V1: Design mit Fehlern → Abgelehnt
2. V2: Korrekturen → Validiert
3. V3: Optimierungen → Genehmigt
4. Komplette History mit Diff verfügbar

## UI-Komponenten

### PDFViewer
- Zeigt Requirements oder Design als Tabelle
- Farbcodierung nach Status
- Prioritäts-Badges

### RequirementsComparisonDialog
- Vollbildansicht
- Statistik-Übersicht (Erfüllt/Nicht erfüllt/Fehlend)
- Detailtabelle mit Soll-Ist-Vergleich
- Zusammenfassung der Abweichungen

### DesignComparisonDialog
- Side-by-side Metadaten
- Änderungs-Statistik
- Detailtabelle mit Diff-Ansicht
- Farb-Legende

## Technische Details

### Komponenten-Hierarchie
```
LayerDetail
├── PDFViewer
├── RequirementsComparisonDialog
│   └── Table mit Requirement-Design Mapping
└── DesignComparisonDialog
    └── Table mit Change Detection
```

### Datenfluss
```
1. User wählt Vergleich
2. Component lädt Mock-Daten basierend auf Dateiname
3. Comparison-Funktion erstellt Diff
4. Dialog rendert Ergebnisse
5. Farbcodierung wird angewendet
```

## Erweiterungsmöglichkeiten

### Für echte Implementierung:
1. PDF-Parser Integration (pdf.js)
2. OCR für gescannte Dokumente
3. AI-basierte Parameter-Extraktion
4. Geometrie-Vergleich bei CAD-Dateien
5. Automatische Toleranzberechnung
6. Export der Vergleichsergebnisse als Report
