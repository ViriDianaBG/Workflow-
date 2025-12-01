/**
 * ============================================
 * API CLIENT MODULE
 * ============================================
 * 
 * Zentrale Stelle für alle Backend-API-Calls
 * 
 * ⚠️ Diese Datei ist VORBEREITET aber noch nicht aktiv!
 * 
 * Um die Backend-Integration zu aktivieren:
 * 1. .env Datei erstellen (siehe .env.example)
 * 2. VITE_API_URL setzen
 * 3. Imports in App.tsx und Components von mockData zu apiClient ändern
 * 4. Funktionen unten auskommentieren und anpassen
 */

import { User, Project, Layer, Design, ValidationResult } from '../types';

// API Base URL aus Environment Variables
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
const API_TIMEOUT = Number(import.meta.env.VITE_API_TIMEOUT) || 30000;

/**
 * HTTP Error Klasse für besseres Error Handling
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Hilfsfunktion: Authorization Header mit JWT Token
 */
function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

/**
 * Hilfsfunktion: Fetch mit Timeout und Error Handling
 */
async function fetchWithTimeout(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new ApiError(
        errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        errorData
      );
    }

    return response;
  } catch (error) {
    clearTimeout(timeout);
    if (error instanceof ApiError) throw error;
    if (error instanceof Error && error.name === 'AbortError') {
      throw new ApiError('Request timeout', 408);
    }
    throw new ApiError('Network error', 0);
  }
}

/**
 * ============================================
 * AUTHENTICATION API
 * ============================================
 */

/**
 * Login-Funktion
 * POST /api/auth/login
 * 
 * @param email - Benutzer Email
 * @param password - Passwort
 * @returns User-Objekt und JWT Token
 */
export async function login(
  email: string,
  password: string
): Promise<{ user: User; token: string }> {
  const response = await fetchWithTimeout(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();
  
  // Token im LocalStorage speichern
  localStorage.setItem('auth_token', data.token);
  localStorage.setItem('currentUser', JSON.stringify(data.user));
  
  return data;
}

/**
 * Logout-Funktion
 * POST /api/auth/logout
 */
export async function logout(): Promise<void> {
  try {
    await fetchWithTimeout(`${API_URL}/auth/logout`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });
  } finally {
    // Auch bei Fehler lokale Session beenden
    localStorage.removeItem('auth_token');
    localStorage.removeItem('currentUser');
  }
}

/**
 * Aktuellen Benutzer vom Server holen
 * GET /api/auth/me
 */
export async function getCurrentUser(): Promise<User | null> {
  try {
    const response = await fetchWithTimeout(`${API_URL}/auth/me`, {
      headers: getAuthHeaders(),
    });
    return await response.json();
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      // Unauthorized - Session abgelaufen
      localStorage.removeItem('auth_token');
      localStorage.removeItem('currentUser');
      return null;
    }
    throw error;
  }
}

/**
 * ============================================
 * PROJECTS API
 * ============================================
 */

/**
 * Alle Projekte abrufen
 * GET /api/projects
 * 
 * @param filters - Optional: status, assignedTo
 */
export async function getProjects(filters?: {
  status?: 'active' | 'archived' | 'completed';
  assignedTo?: string;
}): Promise<Project[]> {
  const params = new URLSearchParams();
  if (filters?.status) params.append('status', filters.status);
  if (filters?.assignedTo) params.append('assignedTo', filters.assignedTo);

  const url = `${API_URL}/projects${params.toString() ? `?${params}` : ''}`;
  const response = await fetchWithTimeout(url, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();
  return data.projects;
}

/**
 * Einzelnes Projekt abrufen
 * GET /api/projects/:id
 */
export async function getProject(projectId: string): Promise<Project> {
  const response = await fetchWithTimeout(`${API_URL}/projects/${projectId}`, {
    headers: getAuthHeaders(),
  });

  return await response.json();
}

/**
 * Neues Projekt erstellen (nur Supervisors)
 * POST /api/projects
 */
export async function createProject(data: {
  name: string;
  description: string;
  assignedDesigners: string[];
  deadline?: string;
}): Promise<Project> {
  const response = await fetchWithTimeout(`${API_URL}/projects`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  return await response.json();
}

/**
 * Projekt aktualisieren (nur Supervisors)
 * PUT /api/projects/:id
 */
export async function updateProject(
  projectId: string,
  data: Partial<Project>
): Promise<Project> {
  const response = await fetchWithTimeout(`${API_URL}/projects/${projectId}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  return await response.json();
}

/**
 * Projekt löschen (nur Supervisors)
 * DELETE /api/projects/:id
 */
export async function deleteProject(projectId: string): Promise<void> {
  await fetchWithTimeout(`${API_URL}/projects/${projectId}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
}

/**
 * ============================================
 * LAYERS API
 * ============================================
 */

/**
 * Neuen Layer erstellen (nur Supervisors)
 * POST /api/projects/:projectId/layers
 */
export async function createLayer(
  projectId: string,
  data: {
    name: string;
    description: string;
    assignedTo?: string;
    deadline?: string;
  }
): Promise<Layer> {
  const response = await fetchWithTimeout(
    `${API_URL}/projects/${projectId}/layers`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }
  );

  return await response.json();
}

/**
 * Layer aktualisieren
 * PUT /api/projects/:projectId/layers/:layerId
 */
export async function updateLayer(
  projectId: string,
  layerId: string,
  data: Partial<Layer>
): Promise<Layer> {
  const response = await fetchWithTimeout(
    `${API_URL}/projects/${projectId}/layers/${layerId}`,
    {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }
  );

  return await response.json();
}

/**
 * Layer entsperren (nur Supervisors)
 * POST /api/projects/:projectId/layers/:layerId/unlock
 */
export async function unlockLayer(
  projectId: string,
  layerId: string
): Promise<Layer> {
  const response = await fetchWithTimeout(
    `${API_URL}/projects/${projectId}/layers/${layerId}/unlock`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
    }
  );

  return await response.json();
}

/**
 * Layer genehmigen (nur Supervisors)
 * POST /api/projects/:projectId/layers/:layerId/approve
 */
export async function approveLayer(
  projectId: string,
  layerId: string,
  approvalNote?: string
): Promise<Layer> {
  const response = await fetchWithTimeout(
    `${API_URL}/projects/${projectId}/layers/${layerId}/approve`,
    {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ approvalNote }),
    }
  );

  return await response.json();
}

/**
 * ============================================
 * FILE UPLOAD API
 * ============================================
 */

/**
 * Requirements-PDF hochladen (nur Supervisors)
 * POST /api/projects/:projectId/requirements
 */
export async function uploadRequirements(
  projectId: string,
  file: File
): Promise<{ requirementsUrl: string }> {
  const formData = new FormData();
  formData.append('file', file);

  const token = localStorage.getItem('auth_token');
  const response = await fetchWithTimeout(
    `${API_URL}/projects/${projectId}/requirements`,
    {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        // NICHT Content-Type setzen bei FormData!
      },
      body: formData,
    }
  );

  return await response.json();
}

/**
 * Design hochladen
 * POST /api/projects/:projectId/layers/:layerId/designs
 */
export async function uploadDesign(
  projectId: string,
  layerId: string,
  file: File,
  commitMessage?: string
): Promise<Design> {
  const formData = new FormData();
  formData.append('file', file);
  if (commitMessage) {
    formData.append('commitMessage', commitMessage);
  }

  const token = localStorage.getItem('auth_token');
  const response = await fetchWithTimeout(
    `${API_URL}/projects/${projectId}/layers/${layerId}/designs`,
    {
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: formData,
    }
  );

  const data = await response.json();
  return data.design;
}

/**
 * ============================================
 * AI VALIDATION API
 * ============================================
 */

/**
 * Design validieren
 * POST /api/validate
 */
export async function validateDesign(
  designId: string,
  requirementsUrl: string
): Promise<ValidationResult> {
  const response = await fetchWithTimeout(`${API_URL}/validate`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify({ designId, requirementsUrl }),
  });

  const data = await response.json();
  return data.validationResult;
}

/**
 * Validierungsergebnisse abrufen
 * GET /api/projects/:projectId/layers/:layerId/validation
 */
export async function getValidationResults(
  projectId: string,
  layerId: string
): Promise<ValidationResult[]> {
  const response = await fetchWithTimeout(
    `${API_URL}/projects/${projectId}/layers/${layerId}/validation`,
    {
      headers: getAuthHeaders(),
    }
  );

  const data = await response.json();
  return data.results;
}

/**
 * ============================================
 * USERS API
 * ============================================
 */

/**
 * Alle Benutzer abrufen
 * GET /api/users
 */
export async function getUsers(): Promise<User[]> {
  const response = await fetchWithTimeout(`${API_URL}/users`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();
  return data.users;
}

/**
 * Einzelnen Benutzer abrufen
 * GET /api/users/:id
 */
export async function getUser(userId: string): Promise<User> {
  const response = await fetchWithTimeout(`${API_URL}/users/${userId}`, {
    headers: getAuthHeaders(),
  });

  return await response.json();
}

/**
 * ============================================
 * HELPER FUNCTIONS
 * ============================================
 */

/**
 * Prüft ob der Benutzer eingeloggt ist
 */
export function isAuthenticated(): boolean {
  return !!localStorage.getItem('auth_token');
}

/**
 * Holt gespeicherten Token
 */
export function getAuthToken(): string | null {
  return localStorage.getItem('auth_token');
}

/**
 * Error Handler für React Components
 */
export function handleApiError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Ein unbekannter Fehler ist aufgetreten';
}

/**
 * ============================================
 * MIGRATION GUIDE
 * ============================================
 * 
 * Um von Mock-Daten zu echtem Backend zu migrieren:
 * 
 * 1. In App.tsx:
 *    - Ersetze: import { mockProjects } from './lib/mockData'
 *    - Mit: import { getProjects } from './lib/apiClient'
 * 
 * 2. In LoginPage.tsx:
 *    - Ersetze: import { authenticate } from './lib/auth'
 *    - Mit: import { login } from './lib/apiClient'
 * 
 * 3. State Management anpassen:
 *    useEffect(() => {
 *      async function loadProjects() {
 *        try {
 *          const projects = await getProjects();
 *          setProjects(projects);
 *        } catch (error) {
 *          console.error('Failed to load projects', error);
 *        }
 *      }
 *      loadProjects();
 *    }, []);
 * 
 * 4. Error Handling hinzufügen:
 *    try {
 *      await createProject(data);
 *    } catch (error) {
 *      toast.error(handleApiError(error));
 *    }
 */
