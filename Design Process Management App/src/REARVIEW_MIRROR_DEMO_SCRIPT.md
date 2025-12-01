# 🎥 Video Demo Script: Rearview Mirror System V6

## 📋 Projekt-Erstellung (Schritt 1)

### Im CreateProjectDialog eingeben:

**Project Name:**
```
Rearview Mirror System V6
```

**Description:**
```
Interior rearview mirror system with integrated camera, auto-dimming function and digital display for blind spot monitoring.
```

**Project Deadline:**
```
2026-01-31
```

**Assign Designers:**
- ☑ Sarah Klein
- ☐ Michael Wagner

---

## 🔧 Layer 1: Mirror Glass Assembly

### CreateLayerDialog:

**Layer Name:**
```
Mirror Glass Assembly
```

**Description:**
```
Auto-dimming mirror glass with electrochromic coating and anti-glare properties
```

**Assigned Designer:**
```
Sarah Klein
```

**Priority:**
```
High
```

**Deadline:**
```
2025-12-15
```

### Requirements Upload (UploadRequirementsDialog):

**File Name:**
```
requirements_mirror_glass.pdf
```

**Critical Requirements:**
- Glass thickness 4mm ±0.2mm with electrochromic layer
- Auto-dimming response time max. 2 seconds
- Reflectivity 60% day / 8% night mode per ECE R46

**Common Requirements:**
- Anti-glare coating on both surfaces
- Operating temperature -40°C to +85°C
- UV protection factor min. 99%

**Minor Requirements:**
- Hydrophobic coating for water repellency
- Easy-clean surface treatment

---

## 🔧 Layer 2: Housing & Bracket System

### CreateLayerDialog:

**Layer Name:**
```
Housing & Bracket System
```

**Description:**
```
Impact-resistant housing with adjustable mounting bracket and vibration dampening
```

**Assigned Designer:**
```
Sarah Klein
```

**Priority:**
```
High
```

**Deadline:**
```
2025-12-25
```

**Depends On:**
```
Mirror Glass Assembly
```

### Requirements Upload:

**File Name:**
```
requirements_housing_bracket.pdf
```

**Critical Requirements:**
- Impact resistance per FMVSS 201 (head impact protection)
- Mounting bracket adjustable ±15° vertical, ±20° horizontal
- Vibration resistance per ISO 16750-3

**Common Requirements:**
- Material ABS plastic UV-stabilized
- Weight max. 450g including bracket
- Tool-free adjustment mechanism

**Minor Requirements:**
- Soft-touch surface at contact points
- Cable routing integrated in bracket

---

## 🔧 Layer 3: Camera Integration Module

### CreateLayerDialog:

**Layer Name:**
```
Camera Integration Module
```

**Description:**
```
Rear-facing camera system for digital rearview and recording functionality
```

**Assigned Designer:**
```
Michael Wagner
```

**Priority:**
```
High
```

**Deadline:**
```
2026-01-10
```

**Depends On:**
```
Housing & Bracket System
```

### Requirements Upload:

**File Name:**
```
requirements_camera_module.pdf
```

**Critical Requirements:**
- Camera resolution min. 1920x1080p @ 30fps
- Field of view 130° horizontal
- Low-light performance min. 0.5 lux

**Common Requirements:**
- HDR (High Dynamic Range) support
- IP67 dust and water protection
- ADAS (Advanced Driver Assistance Systems) compatible

**Minor Requirements:**
- Night vision IR support
- Lens heating for frost prevention

---

## 🔧 Layer 4: Display & Electronics Unit

### CreateLayerDialog:

**Layer Name:**
```
Display & Electronics Unit
```

**Description:**
```
Digital display with control electronics for blind spot monitoring and camera feed
```

**Assigned Designer:**
```
Michael Wagner
```

**Priority:**
```
Medium
```

**Deadline:**
```
2026-01-25
```

**Depends On:**
```
Camera Integration Module
```

### Requirements Upload:

**File Name:**
```
requirements_display_electronics.pdf
```

**Critical Requirements:**
- Display size 12.3" TFT LCD min. 1920x720
- Response time max. 50ms for blind spot warnings
- EMC compliance per ISO 11452-2 (electromagnetic compatibility)

**Common Requirements:**
- Brightness 500 cd/m² adjustable
- Operating voltage 12V ±2V DC
- Power consumption max. 15W

**Minor Requirements:**
- Ambient light sensor for auto-brightness
- Touch-sensitive controls optional

---

## 🎬 Demo Flow Vorschlag

### Szenario 1: Projekt erstellen
1. Als **Thomas Becker** (Supervisor) einloggen
2. "+ New Project" klicken
3. Alle Projekt-Daten eingeben (siehe oben)
4. Projekt erstellen

### Szenario 2: Ersten Layer anlegen
1. Projekt "Rearview Mirror System V6" öffnen
2. Layer "Mirror Glass Assembly" erstellen
3. Requirements-Datei hochladen (Mock-Upload)
4. Layer ist jetzt "In Progress" und wartet auf Designer Upload

### Szenario 3: Zweiten Layer anlegen (gesperrt)
1. Layer "Housing & Bracket System" erstellen
2. "Depends On: Mirror Glass Assembly" setzen
3. Layer ist automatisch **LOCKED** (orange Badge)
4. Requirements hochladen
5. Zeigen: Layer bleibt gesperrt bis Layer 1 approved ist

### Szenario 4: Als Designer arbeiten
1. Ausloggen und als **Sarah Klein** einloggen
2. Dashboard zeigt "Upload Required" für das Projekt
3. Projekt öffnen → Layer 1 öffnen
4. Design hochladen (Mock-PDF)
5. Status wechselt zu "In Review"

### Szenario 5: Als Supervisor reviewen
1. Ausloggen und als **Thomas Becker** einloggen
2. Dashboard zeigt "Requires Your Approval"
3. Layer 1 reviewen → Approve
4. Layer 2 wird automatisch **UNLOCKED**

---

## 📝 Beispiel Design-Uploads

### Für Layer 1 (Sarah Klein):

**File Name:**
```
mirror_glass_assembly_v1.pdf
```

**Version Note:**
```
Initial design with electrochromic coating specification. Auto-dimming tested at 1.8s response time.
```

### Für Layer 2 (Sarah Klein):

**File Name:**
```
housing_bracket_v1.pdf
```

**Version Note:**
```
ABS housing with integrated cable routing. Weight 420g, vibration test pending.
```

### Für Layer 3 (Michael Wagner):

**File Name:**
```
camera_module_v1.pdf
```

**Version Note:**
```
1080p camera module with 130° FOV. HDR support integrated, night vision optional.
```

### Für Layer 4 (Michael Wagner):

**File Name:**
```
display_electronics_v1.pdf
```

**Version Note:**
```
12.3" TFT display with ambient light sensor. Response time 45ms, EMC testing scheduled.
```

---

## ✅ Wichtige Demo-Punkte

1. **Sequenzielles Unlock-System zeigen:**
   - Layer 2 bleibt locked bis Layer 1 approved
   - Layer 3 bleibt locked bis Layer 2 approved

2. **Rollenbasierte Ansichten:**
   - Supervisor: "Requires Your Approval" (orange)
   - Designer: "Upload Required" (grau)
   - Designer: "Awaiting Layer Unlock" wenn gesperrt

3. **GitHub-ähnliche History:**
   - Version Notes bei jedem Upload
   - Commit-History Ansicht im LayerDetail

4. **KI-Validation:**
   - Mock-Fehler für Demo vorbereiten
   - Kritische / Häufige / Nebensächliche Fehler zeigen

5. **Konservatives, professionelles Design:**
   - Klare Typografie
   - Strukturierte Tabellen
   - Status-Badges mit klarer Farbcodierung

---

## 🎯 Key Messages für Kunden

- **Transparenz:** Alle Stakeholder sehen den aktuellen Status
- **Qualitätssicherung:** KI-gestützte Requirement-Checks
- **Effizienz:** Sequenzielles Arbeiten verhindert Nacharbeiten
- **Compliance:** Jede Version dokumentiert und nachvollziehbar
- **Rollenbasiert:** Supervisor kontrolliert, Designer arbeitet fokussiert
