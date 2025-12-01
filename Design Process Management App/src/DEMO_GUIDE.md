# Demo Video Guide

## Video Overview

### Video 1: Supervisor Perspective (approx. 3-4 minutes)
- Create new project (Car Door project)
- View commit history
- Manually accept design (despite critical error)

### Video 2: Designer Perspective (approx. 3-4 minutes)
- Open Kanban board
- Scenario 1: Successful upload (all requirements met)
- Scenario 2: Upload with error (Designer override)

---

## Video 1: Supervisor Perspective

### Supervisor Login Credentials
- **Email:** thomas.becker@company.com
- **Password:** (any)

### 1. Create New Project

**Feature to demonstrate:** Project creation with layer structure

**Dummy data to copy-paste:**

**Project Name:**
```
Premium Sedan Car Door Series E
```

**Project Description:**
```
Development of a car door for the new Premium Sedan Series E. The door must meet the highest safety standards, provide optimal sound insulation, and integrate seamlessly into the overall design. Focus areas: crash safety, weight optimization, aerodynamic integration.
```

**Deadline:**
```
2025-12-31
```

**Assigned Designers:**
- Sarah Klein
- Michael Wagner

---

### 2. Create Layer Structure

After project creation, create the following layers sequentially:

#### Layer 1: Outer Door Panel

**Layer Name:**
```
Outer Door Panel
```

**Layer Description:**
```
Aerodynamically optimized outer panel made of aluminum with integrated reinforcement ribs for stability. Must meet ECE R11 crash requirements and align seamlessly with the body.
```

**Deadline:**
```
2025-11-15
```

**Priority:** High

**Upload Requirements File:**
- Filename: `requirements_door_outer_panel.pdf`

**Critical Requirements:**
```
Sheet thickness 0.8mm ±0.05mm Aluminum 5182
Side impact protection per ECE R11 (50 km/h)
Gap dimension to body max. 3.5mm ±0.3mm
```

**Common Requirements:**
```
Corrosion protection cataphoresis coating
Integrated rib structure for torsional rigidity
Aerodynamic cW value contribution max. 0.012
```

**Minor Requirements:**
```
Implement "Emotional Flow" design language
Surface quality Class A
```

---

#### Layer 2: Inner Door Structure

**Layer Name:**
```
Inner Door Structure
```

**Layer Description:**
```
Load-bearing structure made of high-strength steel with integrated crash elements and mounting points for side impact protection, window regulator, and door lock.
```

**Deadline:**
```
2025-11-25
```

**Priority:** High

**Dependency:** Layer 1 (Outer Door Panel)

**Upload Requirements File:**
- Filename: `requirements_door_inner_structure.pdf`

**Critical Requirements:**
```
High-strength steel min. 800 MPa tensile strength
Side impact beam per FMVSS 214 (54 km/h)
Door hinge mounting points with M10 thread
```

**Common Requirements:**
```
Weight max. 8.5 kg
Anti-corrosion coating hot-dip galvanized
Assembly-friendly geometry
```

**Minor Requirements:**
```
Integrated cable routing
Sound insulation mat brackets
```

---

#### Layer 3: Window Regulator System

**Layer Name:**
```
Window Regulator System
```

**Layer Description:**
```
Electric window regulator with pinch protection, cable drive mechanism, and integration into inner door structure. Must operate quietly and enable emergency lowering.
```

**Deadline:**
```
2025-12-05
```

**Priority:** Medium

**Dependency:** Layer 2 (Inner Door Structure)

**Upload Requirements File:**
- Filename: `requirements_window_regulator.pdf`

**Critical Requirements:**
```
Pinch protection from 100N per ECE R21
Lift speed 80-120 mm/s
Emergency lowering during crash (electronically triggered)
```

**Common Requirements:**
```
Operating noise max. 50 dB(A)
Service life min. 50,000 cycles
Cable drive stainless steel rust-free
```

**Minor Requirements:**
```
One-touch function compatible
Assembly without special tools
```

---

#### Layer 4: Door Trim Panel

**Layer Name:**
```
Door Trim Panel
```

**Layer Description:**
```
Interior trim with integrated armrest panel, speaker grille, leather covering, and ambient lighting. Premium haptics and high-quality material appearance.
```

**Deadline:**
```
2025-12-15
```

**Priority:** Medium

**Dependency:** Layer 3 (Window Regulator System)

**Upload Requirements File:**
- Filename: `requirements_door_trim.pdf`

**Critical Requirements:**
```
Head impact protection per ECE R21 (HIC < 1000)
Fastening min. 8 clip connections
Speaker opening Ø165mm ±2mm
```

**Common Requirements:**
```
Nappa leather color Mocha Brown (RAL 8000 base)
Ambient lighting 64-color RGB
Armrest cover abrasion-resistant (50,000 cycles)
```

**Minor Requirements:**
```
Soft-touch surfaces at contact points
Two-row decorative stitching
```

---

#### Layer 5: Door Lock & Latch Assembly

**Layer Name:**
```
Door Lock & Latch Assembly
```

**Layer Description:**
```
Electric door lock with anti-theft protection, central locking, emergency release, and crash safety. Keyless entry compatible.
```

**Deadline:**
```
2025-12-20
```

**Priority:** High

**Dependency:** Layer 2 (Inner Door Structure)

**Upload Requirements File:**
- Filename: `requirements_door_lock.pdf`

**Critical Requirements:**
```
Anti-theft protection Class 3 per VdS
Crash safety prevents opening on impact
Emergency release mechanical from inside/outside
```

**Common Requirements:**
```
Keyless entry NFC interface
Operating temperature -40°C to +85°C
Service life min. 100,000 cycles
```

**Minor Requirements:**
```
Quiet locking operation
LED status indicator integrable
```

---

### 3. Show Commit History

**Feature to demonstrate:** GitHub-like version history

- Click on project "Premium Sedan Car Door Series E"
- Navigate to a layer with existing designs (e.g., Layer 2 "Inner Door Structure")
- Open History/Versions tab
- Show different versions with comments and status

---

### 4. Manually Accept Design (despite critical error)

**Feature to demonstrate:** Supervisor override

**Scenario:** A designer has uploaded a design with a critical error, but it needs to be accepted for technical reasons.

- Navigate to Layer 2 "Inner Door Structure"
- Open design in "In Review" status
- Review dialog shows critical error
- Supervisor enters feedback comment and accepts anyway
- Show that dependent Layer 3 gets unlocked

---

## Video 2: Designer Perspective

### Designer Login Credentials
- **Email:** sarah.klein@company.com
- **Password:** (any)

### 1. Open Kanban Board

**Feature to demonstrate:** Task overview

- After login, navigate to "Kanban Board"
- Show different columns: To Do, In Progress, In Review, Approved
- Select task: Layer 1 "Outer Door Panel"

---

### 2. Upload Scenario 1: Successful Upload

**Feature to demonstrate:** Automatic validation successful

**PDF filename to upload:**
```
door_outer_panel_v1_validated.pdf
```

**Steps:**
1. Click on Layer 1 "Outer Door Panel"
2. Click "Upload Design" button
3. Select PDF file: `door_outer_panel_v1_validated.pdf`
4. Enter version note:
   ```
   First version after requirements analysis. Sheet thickness 0.8mm, gap dimensions met, crash simulation passed.
   ```
5. Perform upload
6. **Automatic validation runs** (brief loading bar)
7. **Result:** ✅ All requirements met
8. Status changes to "Validated"
9. **Layer 2 is automatically unlocked**
10. Toast notification: "Design successfully uploaded and validated"

---

### 3. Upload Scenario 2: Upload with Error

**Feature to demonstrate:** Validation with error, designer override option

**PDF filename to upload:**
```
door_inner_structure_v1_with_warning.pdf
```

**Steps:**
1. Switch to Layer 2 "Inner Door Structure" (now unlocked)
2. Click "Upload Design" button
3. Select PDF file: `door_inner_structure_v1_with_warning.pdf`
4. Enter version note:
   ```
   Prototype version for initial feedback. Weight not yet finalized.
   ```
5. Perform upload
6. **Automatic validation runs**
7. **Result:** ⚠️ Errors detected

**Error details in dialog:**
- **Critical Error:**
  - Requirement: "High-strength steel min. 800 MPa tensile strength"
  - Problem: "Material specification not clearly indicated in drawing"
  - Location: "Material stamp missing"

- **Common Error:**
  - Requirement: "Weight max. 8.5 kg"
  - Problem: "Current weight: 9.2 kg - exceeds by 0.7 kg"
  - Location: "Overall structure"

8. **Dialog question:** "The design doesn't meet all requirements. Do you want to upload anyway?"
9. Designer clicks "Upload Anyway"
10. Design is uploaded with status "In Review" (due to critical error)
11. Toast notification: "Design uploaded. Supervisor review required."
12. Layer 3 remains locked until approval

---

## Technical Notes for Demo

### Prepare PDF Files
You need the following PDF files (can be simple placeholders):
- `requirements_door_outer_panel.pdf`
- `requirements_door_inner_structure.pdf`
- `requirements_window_regulator.pdf`
- `requirements_door_trim.pdf`
- `requirements_door_lock.pdf`
- `door_outer_panel_v1_validated.pdf`
- `door_inner_structure_v1_with_warning.pdf`

### System Behavior
- **Auto-Approval:** Designs without critical errors are automatically validated
- **Manual Review:** Designs with critical errors require supervisor approval
- **Layer Dependencies:** Layers are unlocked sequentially
- **Commit History:** All changes are logged with timestamps and user info

---

## Feature Checklist

### ✅ Supervisor Features
- [ ] Create new project
- [ ] Define layer structure
- [ ] Set layer dependencies
- [ ] Upload requirements files
- [ ] Categorize Critical/Common/Minor requirements
- [ ] Assign designers
- [ ] Set deadlines
- [ ] Set priorities
- [ ] View commit history
- [ ] Review designs
- [ ] Approve designs (including override)
- [ ] Reject designs with feedback
- [ ] Edit project
- [ ] Edit layer
- [ ] Filter project list
- [ ] Status overview

### ✅ Designer Features
- [ ] View Kanban board
- [ ] See assigned tasks
- [ ] Upload design files
- [ ] Add version notes
- [ ] View automatic validation
- [ ] View error reports
- [ ] Override on errors (with confirmation)
- [ ] Commit history of own designs
- [ ] PDF viewer for requirements
- [ ] Task status tracking
- [ ] Notifications/toasts on status changes

### ✅ System Features
- [ ] Role-based access control
- [ ] Automatic AI validation
- [ ] Three-tier error classification (Critical/Common/Minor)
- [ ] Sequential layer unlocking
- [ ] Dependency management
- [ ] Auto-locking on rejection
- [ ] GitHub-like commit history
- [ ] Toast notifications
- [ ] Status tracking (Locked/In-Progress/In-Review/Approved)
- [ ] Login/logout system

---

## Recommended Video Flow

### Video 1 (Supervisor): 
1. Intro: Brief system explanation (10 sec)
2. Login as supervisor (5 sec)
3. Create project with all details (60 sec)
4. Create Layer 1-2 with requirements (90 sec)
5. Open and explain commit history (30 sec)
6. Review and accept design with critical error (45 sec)
7. Outro (10 sec)

**Total: approx. 3:30 minutes**

### Video 2 (Designer):
1. Intro (10 sec)
2. Login as designer (5 sec)
3. Show Kanban board (20 sec)
4. Scenario 1: Successful upload (60 sec)
5. Scenario 2: Upload with error and override (90 sec)
6. Outro (10 sec)

**Total: approx. 3:15 minutes**
