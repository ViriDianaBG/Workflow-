import { User } from '../types';
import { mockUsers } from './mockData';

/**
 * ============================================
 * AUTHENTICATION MODULE
 * ============================================
 * 
 * ⚠️ IMPORTANT: This file contains MOCK authentication!
 * 
 * For backend integration, this file must be adapted:
 * 
 * 1. Replace authenticate() with real API call:
 *    - POST /api/auth/login
 *    - Store JWT token in localStorage
 * 
 * 2. Implement token refresh logic
 * 
 * 3. Add error handling
 * 
 * Example implementation with fetch:
 * 
 * export const authenticate = async (email: string, password: string): Promise<User | null> => {
 *   try {
 *     const response = await fetch(`${API_URL}/auth/login`, {
 *       method: 'POST',
 *       headers: { 'Content-Type': 'application/json' },
 *       body: JSON.stringify({ email, password })
 *     });
 * 
 *     if (!response.ok) return null;
 * 
 *     const { user, token } = await response.json();
 *     localStorage.setItem('auth_token', token);
 *     return user;
 *   } catch (error) {
 *     console.error('Login failed:', error);
 *     return null;
 *   }
 * };
 */

/**
 * Mock authentication for demo purposes
 * Accepts any password for registered demo users
 * 
 * @param email - User email
 * @param password - Password (not validated in mock)
 * @returns User object or null on error
 * 
 * TODO: Replace with real API call
 */
export const authenticate = (email: string, password: string): User | null => {
  // Mock authentication - in real app this would call backend
  const user = mockUsers.find(u => u.email === email);
  
  // For demo purposes, accept any password
  if (user) {
    return user;
  }
  
  return null;
};

/**
 * Gets the currently logged-in user from LocalStorage
 * 
 * @returns User object or null if not logged in
 * 
 * TODO: In production, validate JWT token and fetch user data from backend
 */
export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem('currentUser');
  if (userStr) {
    return JSON.parse(userStr);
  }
  return null;
};

/**
 * Stores the current user in LocalStorage
 * 
 * @param user - User object or null to clear
 * 
 * TODO: For backend integration, only store token, not complete user object
 */
export const setCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  } else {
    localStorage.removeItem('currentUser');
  }
};

/**
 * Logs out the user and clears all session data
 * 
 * TODO: Also invalidate token on backend (POST /api/auth/logout)
 */
export const logout = (): void => {
  localStorage.removeItem('currentUser');
  // TODO: localStorage.removeItem('auth_token');
  // TODO: API call to invalidate token
};