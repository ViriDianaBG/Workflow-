# Demo Quick Reference

## 🎬 Video 1: Supervisor Perspective

### Login
```
Email: thomas.becker@company.com
Password: (any)
```

### Project Already Created
✅ The project "Premium Sedan Car Door Series E" already exists with 5 layers!

---

## 🎬 Video 2: Designer Perspective

### Login
```
Email: sarah.klein@company.com
Password: (any)
```

### Scenario 1: Successful Upload
**Layer:** Outer Door Panel (already approved - use new layer for demo if needed)

**PDF Filename:**
```
door_outer_panel_v1_validated.pdf
```

**Version Note:**
```
First version after requirements analysis. Sheet thickness 0.8mm, gap dimensions met, crash simulation passed.
```

**Expected Result:** ✅ All requirements met, automatically validated

---

### Scenario 2: Upload with Error
**Layer:** Inner Door Structure (Status: in-review)

**PDF Filename:**
```
door_inner_structure_v1_with_warning.pdf
```

**Version Note:**
```
Prototype version for initial feedback. Weight not yet finalized.
```

**Expected Result:**
- ❌ 1 critical error: Material specification missing
- ⚠️ 1 common error: Weight exceeded (9.2 kg instead of 8.5 kg)
- Dialog: "Upload anyway?" → Status becomes "in-review"

---

## 📋 Feature Checklist for Videos

### Video 1: Supervisor
- [ ] Login
- [ ] Show project list
- [ ] Open car door project
- [ ] Show layer overview (5 layers with dependencies)
- [ ] Navigate to Inner Door Structure (in-review status)
- [ ] Review design with critical error
- [ ] Add supervisor comment
- [ ] Accept anyway (override)
- [ ] Show commit history

### Video 2: Designer
- [ ] Login
- [ ] Open Kanban board
- [ ] See assigned tasks
- [ ] Scenario 1: Successful upload
- [ ] View automatic validation
- [ ] Scenario 2: Upload with error
- [ ] View error details
- [ ] Override confirmation
- [ ] Observe status change

---

## 🚗 Car Door Project Details

**Project ID:** proj-6
**Name:** Premium Sedan Car Door Series E
**Supervisor:** Thomas Becker (ID: 4)
**Designers:** Sarah Klein (ID: 5), Michael Wagner (ID: 6)

### Layer Structure:
1. ✅ **Outer Door Panel** (approved) - Sarah Klein
2. 🔍 **Inner Door Structure** (in-review, has critical error) - Sarah Klein
3. 🔒 **Window Regulator System** (locked, depends on Layer 2) - Michael Wagner
4. 🔒 **Door Trim Panel** (locked, depends on Layer 3) - Michael Wagner
5. 🔒 **Door Lock & Latch Assembly** (locked, depends on Layer 2) - Sarah Klein

---

## 💡 Demo Tips

### For Realistic Demo PDFs:
Create simple PDFs with the following content:
- **requirements_door_outer_panel.pdf**: Any technical drawing
- **requirements_door_inner_structure.pdf**: Any technical drawing
- **door_outer_panel_v1_validated.pdf**: Any design document
- **door_inner_structure_v1_with_warning.pdf**: Any design document (with intentional "errors")

The system simulates validation automatically based on mock data!

### Video Timing:
- **Video 1 (Supervisor):** approx. 3:30 min
  - 0:00-0:10 Intro
  - 0:10-0:30 Login & navigation
  - 0:30-1:30 Project overview & layer structure
  - 1:30-2:30 Commit history
  - 2:30-3:20 Design review & override
  - 3:20-3:30 Outro

- **Video 2 (Designer):** approx. 3:15 min
  - 0:00-0:10 Intro
  - 0:10-0:30 Login & Kanban board
  - 0:30-1:30 Scenario 1 (Success)
  - 1:30-3:00 Scenario 2 (Error + Override)
  - 3:00-3:15 Outro

---

## 🔑 All Login Credentials

### Supervisors:
```
Thomas Becker: thomas.becker@company.com
```

### Designers:
```
Sarah Klein: sarah.klein@company.com
Michael Wagner: michael.wagner@company.com
```

**Password:** Any (system accepts any password for demo purposes)

---

## 📊 System Features Overview

### Key Capabilities:
- ✅ Role-based access control (Supervisor/Designer)
- ✅ Automatic AI-powered validation
- ✅ Three-tier error classification (Critical/Common/Minor)
- ✅ Sequential layer unlocking based on dependencies
- ✅ Supervisor override for exceptional cases
- ✅ GitHub-style commit history with versions
- ✅ Real-time status tracking
- ✅ File upload with version notes
- ✅ Toast notifications for status changes
- ✅ Kanban board for task management
- ✅ PDF viewer for requirements
- ✅ Review comments and feedback system

### Workflow:
1. **Supervisor** creates project and defines layers with requirements
2. **Designer** uploads designs to unlocked layers
3. **System** automatically validates against requirements
4. **Supervisor** reviews designs with critical errors
5. **System** unlocks dependent layers after approval
6. **Designer** continues with next layer

---

## 🎯 Demo Success Tips

1. **Prepare all PDF files beforehand** - even simple placeholders work
2. **Practice the flow** - know exactly which buttons to click
3. **Show the layer dependency cascade** - this is a key feature
4. **Emphasize the automatic validation** - AI-powered quality control
5. **Demonstrate both success and error scenarios** - real-world usage
6. **Show the commit history** - version tracking like GitHub
7. **Keep it concise** - stick to the 3-4 minute timeframe
8. **Explain the business value** - quality assurance, process control

---

## 📝 Quick Copy-Paste Data

### For Supervisor Video:
**Project already exists** with these details:
- Name: Premium Sedan Car Door Series E
- Description: Development of a car door for the new Premium Sedan Series E...
- Deadline: 2025-12-31
- 5 Layers with automotive-specific requirements

### For Designer Video:
**Version Note (Success):**
```
First version after requirements analysis. Sheet thickness 0.8mm, gap dimensions met, crash simulation passed.
```

**Version Note (Error):**
```
Prototype version for initial feedback. Weight not yet finalized.
```

**PDF Files Needed:**
- door_outer_panel_v1_validated.pdf
- door_inner_structure_v1_with_warning.pdf