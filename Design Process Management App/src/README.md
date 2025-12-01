# Design Monitoring System - Frontend

A role-based system for monitoring industrial design processes and quality assurance for large enterprises.

## 🎯 Overview

This system enables structured management of design projects with clear role separation between Supervisors and Designers. An integrated AI component compares uploaded designs against requirements and provides structured feedback.

### Core Features

- **Role-Based Access**: Supervisors and Designers with different permissions
- **Project Management**: Creation and management of design projects
- **Layer System**: Sequential division of projects into editable layers
- **File Management**: Upload of requirements (PDF) and design files
- **AI-Powered Feedback**: Automatic validation with categorized error messages
- **Commit History**: GitHub-like version control
- **Kanban Board**: Visual project tracking

## 🏗️ Architecture

### Frontend Stack
- **React 18** with TypeScript
- **Tailwind CSS v4.0** for styling
- **Lucide React** for icons
- **Recharts** for data visualization
- **React PDF** for PDF display
- **Sonner** for toast notifications

### Current Implementation
The frontend currently runs with **mock data** (`/lib/mockData.ts`) and is ready for backend integration.

## 📁 Project Structure

```
├── components/              # React components
│   ├── ui/                 # Reusable UI components
│   ├── LoginPage.tsx       # Authentication
│   ├── DashboardLayout.tsx # Main layout
│   ├── ProjectList.tsx     # Project overview
│   ├── ProjectDetail.tsx   # Project details
│   ├── LayerDetail.tsx     # Layer management
│   ├── KanbanBoard.tsx     # Kanban view
│   └── ...Dialogs.tsx      # Various dialog components
├── lib/                     # Utility functions
│   ├── auth.ts             # Authentication logic
│   ├── mockData.ts         # Demo data (to be replaced by API calls)
│   ├── pdfMocks.ts         # PDF mock data
│   └── validation.ts       # Validation functions
├── types/                   # TypeScript definitions
│   └── index.ts            # Central type definitions
├── styles/                  # Global styles
│   └── globals.css         # Tailwind configuration & custom styles
├── guidelines/              # Project documentation
└── App.tsx                  # Main app component
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Demo Accounts

The system includes 3 pre-configured demo accounts:

| Name | Email | Role | Password |
|------|-------|------|----------|
| Thomas Becker | thomas.becker@company.com | Supervisor | demo |
| Sarah Klein | sarah.klein@company.com | Designer | demo |
| Michael Wagner | michael.wagner@company.com | Designer | demo |

## 🔧 Backend Integration Preparation

### Required API Endpoints

The frontend is prepared for the following backend endpoints:

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Current user

#### User Management
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user

#### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

#### Layers
- `POST /api/projects/:projectId/layers` - Create layer
- `PUT /api/projects/:projectId/layers/:layerId` - Update layer
- `POST /api/projects/:projectId/layers/:layerId/unlock` - Unlock layer

#### Files
- `POST /api/projects/:projectId/requirements` - Upload requirements PDF
- `POST /api/projects/:projectId/layers/:layerId/designs` - Upload design
- `GET /api/files/:fileId` - Get file

#### AI Validation
- `POST /api/validate` - Validate design against requirements
- `GET /api/projects/:projectId/layers/:layerId/validation` - Get validation results

### Environment Variables

Create a `.env` file in the root directory:

```env
# API Configuration
VITE_API_URL=http://localhost:3000/api
VITE_API_TIMEOUT=30000

# Optional: Supabase Configuration (if using Supabase)
# VITE_SUPABASE_URL=your-project-url
# VITE_SUPABASE_ANON_KEY=your-anon-key

# Optional: AI Service Configuration
# VITE_AI_SERVICE_URL=your-ai-service-url
# VITE_AI_API_KEY=your-ai-api-key
```

### Mock Functions to Replace

The following files contain mock data and need to be replaced with real API calls:

1. **`/lib/auth.ts`**: Login/logout functions
2. **`/lib/mockData.ts`**: Project and user data
3. **`/lib/pdfMocks.ts`**: PDF data

## 📊 Backend Options

### Option 1: Supabase (Recommended)
✅ Fast setup  
✅ PostgreSQL database  
✅ Authentication integrated  
✅ File storage out-of-the-box  
✅ Row Level Security for roles  

### Option 2: PocketBase
✅ Go-based, very performant  
✅ SQLite database  
✅ Admin UI included  
✅ Easy deployment  
⚠️ Fewer features than Supabase  

### Option 3: Custom Node.js Backend
✅ Full control  
✅ Flexible business logic  
✅ Stack: Express.js + PostgreSQL + TypeORM  
⚠️ More development effort  

See **BACKEND.md** for detailed information.

## 📦 Deployment

### Netlify / Vercel
```bash
# Build command
npm run build

# Output directory
dist/
```

### Docker (Prepared)
```dockerfile
# See Dockerfile in repository
```

## 🎨 Design Principles

- **Simple & Conservative**: Focus on functionality
- **Modern**: Current UI/UX standards
- **Responsive**: Optimized for desktop use
- **Consistent**: Unified design system

## 🔐 Security Notes

⚠️ **Important for Production:**
- Change all passwords in demo data
- Use HTTPS
- Never store API keys in frontend code
- Configure CORS correctly
- Implement input validation in backend

## 📚 Additional Documentation

- `DEMO_GUIDE.md` - Guide for customer presentations
- `DEMO_QUICK_REFERENCE.md` - Quick reference for demos
- `BACKEND.md` - Detailed backend integration documentation
- `guidelines/Guidelines.md` - Development guidelines

## 🤝 Development Workflow

### Git Branches
```bash
# Production branch
main

# Development branch
develop

# Demo branch (with mock data for presentations)
demo
```

### Commit Conventions
```
feat: New feature
fix: Bug fix
docs: Documentation
style: Formatting
refactor: Code refactoring
test: Tests
chore: Build process, dependencies
```

## 🐛 Known Limitations

- PDF viewer currently loads mock PDFs (Base64)
- No real file upload functionality (simulated)
- AI validation currently returns static mock results
- Session management only in LocalStorage (temporary)

## 📞 Support & Contact

For questions about backend integration:
- See API documentation in `BACKEND.md`
- TypeScript types are fully defined in `/types/index.ts`

---

**Status**: ✅ Frontend complete | ⏳ Backend integration pending  
**Last Updated**: November 2025