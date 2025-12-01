# Backend-Integration Dokumentation

Diese Dokumentation beschreibt die Anforderungen und Möglichkeiten für die Backend-Integration des Design Monitoring Systems.

## 📋 Inhaltsverzeichnis

1. [Datenmodell](#datenmodell)
2. [API-Spezifikation](#api-spezifikation)
3. [Backend-Optionen](#backend-optionen)
4. [Migration von Mock-Daten](#migration-von-mock-daten)
5. [Authentifizierung & Autorisierung](#authentifizierung--autorisierung)
6. [File-Storage](#file-storage)
7. [KI-Integration](#ki-integration)

---

## 🗄️ Datenmodell

Alle TypeScript-Typen sind in `/types/index.ts` definiert. Hier die Hauptentitäten:

### User
```typescript
interface User {
  id: string;
  name: string;
  email: string;
  role: 'supervisor' | 'designer';
  createdAt?: string;
}
```

### Project
```typescript
interface Project {
  id: string;
  name: string;
  description: string;
  createdBy: string;           // User ID
  createdAt: string;
  lastModified: string;
  lastModifiedBy: string;      // User ID
  currentVersion: string;
  pendingAction?: string;
  status: 'active' | 'archived' | 'completed';
  assignedDesigners: string[]; // User IDs
  layers: Layer[];
  deadline?: string;
  requirementsUrl?: string;    // PDF URL
}
```

### Layer
```typescript
interface Layer {
  id: string;
  projectId: string;
  name: string;
  description: string;
  order: number;              // Sequenzielle Reihenfolge
  status: 'locked' | 'unlocked' | 'in_progress' | 'review' | 'approved';
  assignedTo?: string;        // Designer User ID
  designs: Design[];
  createdAt: string;
  unlockedAt?: string;
  approvedAt?: string;
  approvedBy?: string;        // Supervisor User ID
  deadline?: string;
}
```

### Design
```typescript
interface Design {
  id: string;
  layerId: string;
  version: string;
  uploadedBy: string;         // User ID
  uploadedAt: string;
  fileUrl: string;
  fileName: string;
  fileSize: number;
  status: 'pending' | 'validated' | 'approved' | 'rejected';
  validationResult?: ValidationResult;
  commitMessage?: string;
}
```

### ValidationResult
```typescript
interface ValidationResult {
  id: string;
  designId: string;
  validatedAt: string;
  overallScore: number;       // 0-100
  passed: boolean;
  categories: {
    critical: ValidationError[];
    frequent: ValidationError[];
    minor: ValidationError[];
  };
  summary: string;
}

interface ValidationError {
  id: string;
  category: 'critical' | 'frequent' | 'minor';
  title: string;
  description: string;
  location?: string;
  suggestion?: string;
}
```

---

## 🔌 API-Spezifikation

### Authentication

#### POST `/api/auth/login`
**Request:**
```json
{
  "email": "user@company.com",
  "password": "password"
}
```
**Response:**
```json
{
  "user": {
    "id": "user-id",
    "name": "User Name",
    "email": "user@company.com",
    "role": "supervisor"
  },
  "token": "jwt-token"
}
```

#### POST `/api/auth/logout`
**Headers:** `Authorization: Bearer {token}`  
**Response:** `204 No Content`

#### GET `/api/auth/me`
**Headers:** `Authorization: Bearer {token}`  
**Response:**
```json
{
  "id": "user-id",
  "name": "User Name",
  "email": "user@company.com",
  "role": "supervisor"
}
```

---

### Projects

#### GET `/api/projects`
**Headers:** `Authorization: Bearer {token}`  
**Query Params:**
- `status`: `active` | `archived` | `completed` (optional)
- `assignedTo`: User ID (optional, für Designer)

**Response:**
```json
{
  "projects": [
    {
      "id": "proj-1",
      "name": "Project Name",
      "description": "Description",
      "status": "active",
      "currentVersion": "v1.0",
      "createdAt": "2025-01-01T00:00:00Z",
      "lastModified": "2025-01-02T00:00:00Z",
      "assignedDesigners": ["user-1", "user-2"],
      "layers": [...]
    }
  ]
}
```

#### POST `/api/projects`
**Headers:** `Authorization: Bearer {token}`  
**Permissions:** Nur Supervisors  
**Request:**
```json
{
  "name": "New Project",
  "description": "Project description",
  "assignedDesigners": ["user-id-1", "user-id-2"],
  "deadline": "2025-12-31T23:59:59Z"
}
```
**Response:** `201 Created` + Project Object

#### GET `/api/projects/:id`
**Response:** Project Object mit allen Layers und Designs

#### PUT `/api/projects/:id`
**Permissions:** Nur Supervisors  
**Request:** Partial Project Object  
**Response:** Updated Project Object

#### DELETE `/api/projects/:id`
**Permissions:** Nur Supervisors  
**Response:** `204 No Content`

---

### Layers

#### POST `/api/projects/:projectId/layers`
**Permissions:** Nur Supervisors  
**Request:**
```json
{
  "name": "Layer 1: Base Structure",
  "description": "Foundation layer",
  "assignedTo": "designer-user-id",
  "deadline": "2025-12-31T23:59:59Z"
}
```
**Response:** `201 Created` + Layer Object

#### PUT `/api/projects/:projectId/layers/:layerId`
**Request:** Partial Layer Object  
**Response:** Updated Layer Object

#### POST `/api/projects/:projectId/layers/:layerId/unlock`
**Permissions:** Nur Supervisors  
**Logic:** Layer kann nur entsperrt werden, wenn vorheriger Layer approved ist  
**Response:** Updated Layer Object mit `status: 'unlocked'`

#### POST `/api/projects/:projectId/layers/:layerId/approve`
**Permissions:** Nur Supervisors  
**Request:**
```json
{
  "approvalNote": "Looks good, approved!"
}
```
**Response:** Updated Layer Object mit `status: 'approved'`

---

### Designs (File Uploads)

#### POST `/api/projects/:projectId/layers/:layerId/designs`
**Headers:** `Content-Type: multipart/form-data`  
**Permissions:** Nur zugewiesene Designer  
**Request:**
```
file: [Binary File Data]
commitMessage: "Initial design upload"
```
**Response:**
```json
{
  "design": {
    "id": "design-1",
    "layerId": "layer-1",
    "version": "v1.0",
    "fileUrl": "https://storage.../design.pdf",
    "fileName": "door-design.pdf",
    "fileSize": 2048576,
    "uploadedAt": "2025-01-01T12:00:00Z",
    "status": "pending"
  }
}
```

#### GET `/api/designs/:designId`
**Response:** Design Object

#### GET `/api/files/:fileId`
**Response:** Binary File oder Redirect zu Storage URL

---

### Requirements Upload

#### POST `/api/projects/:projectId/requirements`
**Headers:** `Content-Type: multipart/form-data`  
**Permissions:** Nur Supervisors  
**Request:**
```
file: [PDF Binary Data]
```
**Response:**
```json
{
  "requirementsUrl": "https://storage.../requirements.pdf"
}
```

---

### AI Validation

#### POST `/api/validate`
**Request:**
```json
{
  "designId": "design-1",
  "requirementsUrl": "https://storage.../requirements.pdf"
}
```
**Response:**
```json
{
  "validationResult": {
    "id": "validation-1",
    "designId": "design-1",
    "validatedAt": "2025-01-01T12:05:00Z",
    "overallScore": 85,
    "passed": true,
    "categories": {
      "critical": [],
      "frequent": [
        {
          "id": "err-1",
          "category": "frequent",
          "title": "Minor dimension deviation",
          "description": "Door width is 2mm off spec",
          "suggestion": "Adjust width to 850mm"
        }
      ],
      "minor": []
    },
    "summary": "Design meets most requirements with minor adjustments needed"
  }
}
```

---

## 🔧 Backend-Optionen

### Option 1: Supabase (⭐ Empfohlen)

**Vorteile:**
- ✅ Schnellster Setup (< 1 Tag)
- ✅ PostgreSQL-Datenbank
- ✅ Built-in Authentication mit Row Level Security
- ✅ Storage für PDFs/Designs integriert
- ✅ Realtime Subscriptions
- ✅ Auto-generierte REST API

**Setup-Schritte:**

1. **Supabase-Projekt erstellen** auf [supabase.com](https://supabase.com)

2. **Datenbank-Schema erstellen** (`schema.sql`):
```sql
-- Users Table (ergänzt Supabase Auth)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT CHECK (role IN ('supervisor', 'designer')),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Projects Table
CREATE TABLE projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  last_modified TIMESTAMP DEFAULT NOW(),
  last_modified_by UUID REFERENCES profiles(id),
  current_version TEXT DEFAULT 'v1.0',
  status TEXT CHECK (status IN ('active', 'archived', 'completed')),
  requirements_url TEXT,
  deadline TIMESTAMP
);

-- Project Assignments
CREATE TABLE project_assignments (
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  designer_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, designer_id)
);

-- Layers Table
CREATE TABLE layers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  order_number INTEGER NOT NULL,
  status TEXT CHECK (status IN ('locked', 'unlocked', 'in_progress', 'review', 'approved')),
  assigned_to UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  unlocked_at TIMESTAMP,
  approved_at TIMESTAMP,
  approved_by UUID REFERENCES profiles(id),
  deadline TIMESTAMP
);

-- Designs Table
CREATE TABLE designs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  layer_id UUID REFERENCES layers(id) ON DELETE CASCADE,
  version TEXT NOT NULL,
  uploaded_by UUID REFERENCES profiles(id),
  uploaded_at TIMESTAMP DEFAULT NOW(),
  file_url TEXT NOT NULL,
  file_name TEXT NOT NULL,
  file_size BIGINT,
  status TEXT CHECK (status IN ('pending', 'validated', 'approved', 'rejected')),
  commit_message TEXT
);

-- Validation Results
CREATE TABLE validation_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  design_id UUID REFERENCES designs(id) ON DELETE CASCADE,
  validated_at TIMESTAMP DEFAULT NOW(),
  overall_score INTEGER CHECK (overall_score >= 0 AND overall_score <= 100),
  passed BOOLEAN,
  summary TEXT,
  errors JSONB -- Stores all validation errors
);

-- Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE layers ENABLE ROW LEVEL SECURITY;
ALTER TABLE designs ENABLE ROW LEVEL SECURITY;

-- Policies (Beispiel)
CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Supervisors can do everything on projects"
  ON projects FOR ALL
  USING (auth.uid() IN (
    SELECT id FROM profiles WHERE role = 'supervisor'
  ));

CREATE POLICY "Designers can view assigned projects"
  ON projects FOR SELECT
  USING (
    auth.uid() IN (
      SELECT designer_id FROM project_assignments WHERE project_id = id
    )
  );
```

3. **Storage Buckets erstellen**:
- `requirements` - für Requirements-PDFs
- `designs` - für Design-Uploads

4. **Frontend anpassen**:
```typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

**Kosten:** Free tier für Development, ca. $25/Monat für Production

---

### Option 2: PocketBase

**Vorteile:**
- ✅ Single binary, einfaches Deployment
- ✅ SQLite-Datenbank (oder PostgreSQL)
- ✅ Admin-Dashboard inklusive
- ✅ Realtime Subscriptions
- ✅ Go-Performance

**Setup:**
```bash
# PocketBase herunterladen
wget https://github.com/pocketbase/pocketbase/releases/download/v0.20.0/pocketbase_0.20.0_linux_amd64.zip

# Starten
./pocketbase serve

# Collections über Admin UI erstellen (http://localhost:8090/_/)
```

**Kosten:** Kostenlos, nur Hosting-Kosten

---

### Option 3: Custom Node.js Backend

**Stack:**
- Express.js
- TypeORM + PostgreSQL
- Multer für File Uploads
- JWT für Authentication

**Struktur:**
```
backend/
├── src/
│   ├── controllers/
│   ├── services/
│   ├── models/
│   ├── middleware/
│   └── routes/
├── uploads/
└── package.json
```

**Beispiel-Code:**
```typescript
// src/controllers/projectController.ts
import { Request, Response } from 'express';
import { ProjectService } from '../services/projectService';

export class ProjectController {
  async getAllProjects(req: Request, res: Response) {
    const userId = req.user.id;
    const projects = await ProjectService.getProjectsForUser(userId);
    res.json({ projects });
  }
  
  async createProject(req: Request, res: Response) {
    if (req.user.role !== 'supervisor') {
      return res.status(403).json({ error: 'Unauthorized' });
    }
    const project = await ProjectService.create(req.body, req.user.id);
    res.status(201).json(project);
  }
}
```

**Kosten:** VPS/Cloud-Hosting (ab $5/Monat)

---

## 🔄 Migration von Mock-Daten

### Schritt 1: API-Client erstellen

```typescript
// lib/api.ts
const API_URL = import.meta.env.VITE_API_URL;

export class ApiClient {
  private static getHeaders(): HeadersInit {
    const token = localStorage.getItem('auth_token');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  static async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: this.getHeaders()
    });
    if (!response.ok) throw new Error('API Error');
    return response.json();
  }

  static async post<T>(endpoint: string, data: any): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('API Error');
    return response.json();
  }
  
  // ... weitere Methoden
}
```

### Schritt 2: Auth-Functions anpassen

```typescript
// lib/auth.ts - ERSETZEN
export async function login(email: string, password: string): Promise<User> {
  const response = await ApiClient.post<{user: User, token: string}>(
    '/auth/login',
    { email, password }
  );
  
  localStorage.setItem('auth_token', response.token);
  localStorage.setItem('user', JSON.stringify(response.user));
  
  return response.user;
}

export async function logout(): Promise<void> {
  await ApiClient.post('/auth/logout', {});
  localStorage.removeItem('auth_token');
  localStorage.removeItem('user');
}
```

### Schritt 3: Data-Fetching in App.tsx

```typescript
// App.tsx - ANPASSEN
useEffect(() => {
  async function loadProjects() {
    try {
      const data = await ApiClient.get<{projects: Project[]}>('/projects');
      setProjects(data.projects);
    } catch (error) {
      console.error('Failed to load projects', error);
    }
  }
  
  if (currentUser) {
    loadProjects();
  }
}, [currentUser]);
```

---

## 🔐 Authentifizierung & Autorisierung

### JWT-basierte Authentication

**Flow:**
1. User logged ein → Backend gibt JWT zurück
2. Frontend speichert JWT im LocalStorage
3. Alle API-Requests enthalten JWT im `Authorization` Header
4. Backend validiert JWT bei jedem Request

### Role-Based Access Control (RBAC)

**Supervisor-Permissions:**
- Projekte erstellen/bearbeiten/löschen
- Layer erstellen/entsperren/genehmigen
- Requirements hochladen
- Designer zuweisen
- Alle Projekte sehen

**Designer-Permissions:**
- Zugewiesene Projekte sehen
- Designs in entsperrte Layer hochladen
- Eigene Designs bearbeiten
- Validation-Ergebnisse sehen

**Backend-Check (Beispiel):**
```typescript
// middleware/checkRole.ts
export function requireSupervisor(req, res, next) {
  if (req.user.role !== 'supervisor') {
    return res.status(403).json({ error: 'Supervisor role required' });
  }
  next();
}
```

---

## 📦 File-Storage

### Anforderungen
- PDFs bis 50 MB (Requirements, Designs)
- Bilder bis 10 MB
- Sichere, authentifizierte Downloads
- Versionierung

### Supabase Storage
```typescript
// Upload
const { data, error } = await supabase.storage
  .from('designs')
  .upload(`${projectId}/${layerId}/${fileName}`, file);

// Download URL
const { data } = supabase.storage
  .from('designs')
  .getPublicUrl(filePath);
```

### Custom Backend (S3/MinIO)
```typescript
import multer from 'multer';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const upload = multer({ storage: multer.memoryStorage() });

app.post('/upload', upload.single('file'), async (req, res) => {
  const command = new PutObjectCommand({
    Bucket: 'designs',
    Key: `${Date.now()}-${req.file.originalname}`,
    Body: req.file.buffer
  });
  await s3Client.send(command);
  // ...
});
```

---

## 🤖 KI-Integration

### Validation-Service Architektur

```
Frontend → Backend API → AI Service → Response
                ↓
           Save to DB
```

### AI-Service Optionen

**Option A: OpenAI GPT-4 Vision**
```typescript
// ai-service.ts
import OpenAI from 'openai';

export async function validateDesign(
  designUrl: string,
  requirementsUrl: string
): Promise<ValidationResult> {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  
  const response = await openai.chat.completions.create({
    model: 'gpt-4-vision-preview',
    messages: [
      {
        role: 'user',
        content: [
          { type: 'text', text: 'Compare this design against requirements...' },
          { type: 'image_url', image_url: { url: designUrl } },
          { type: 'image_url', image_url: { url: requirementsUrl } }
        ]
      }
    ]
  });
  
  // Parse response into ValidationResult
  return parseValidation(response);
}
```

**Option B: Custom Computer Vision Model**
- TensorFlow/PyTorch Model
- Deployed als Microservice
- Spezifisch trainiert auf Industrie-Designs

**Option C: Hybrid Approach**
- PDF-Text-Extraktion (pdf.js)
- OCR für technische Zeichnungen (Tesseract)
- LLM für semantischen Vergleich

---

## 📞 Support & Nächste Schritte

### Recommended Implementation Order

1. **Week 1**: Backend Setup + Authentication
2. **Week 2**: Projects & Layers CRUD
3. **Week 3**: File Upload & Storage
4. **Week 4**: AI Validation Integration
5. **Week 5**: Testing & Refinement

### Hilfreiche Ressourcen

- Supabase Docs: https://supabase.com/docs
- PocketBase Docs: https://pocketbase.io/docs
- TypeScript Types: `/types/index.ts`
- Frontend Code: Vollständig kommentiert

---

**Fragen?** Alle Types und Interfaces sind in `/types/index.ts` definiert und vollständig TypeScript-kompatibel.
