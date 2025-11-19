/**
 * Authentication Service
 * Handles user authentication, JWT token management, and role-based access
 */

import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User, UserRole, LoginCredentials } from '../models/user.model';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // BehaviorSubject to track current user state
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;

  // Mock users for demonstration (in production, this would be handled by backend)
  private mockUsers = [
    { 
      id: 1, 
      username: 'admin', 
      password: 'admin123', 
      email: 'admin@smartdine.com', 
      role: UserRole.ADMIN 
    },
    { 
      id: 2, 
      username: 'user', 
      password: 'user123', 
      email: 'user@smartdine.com', 
      role: UserRole.USER 
    }
  ];

  constructor(private router: Router) {
    // Initialize with user from localStorage if available
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  /**
   * Get the current user value
   */
  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Login method - validates credentials and generates JWT token
   * @param credentials - username and password
   * @returns Observable<User> if successful, throws error otherwise
   */
  login(credentials: LoginCredentials): Observable<User> {
    // Find user in mock database
    const user = this.mockUsers.find(
      u => u.username === credentials.username && u.password === credentials.password
    );

    if (user) {
      // Generate mock JWT token (in production, this comes from backend)
      const token = this.generateMockJWT(user);
      
      // Create user object without password
      const authenticatedUser: User = {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role,
        token: token
      };

      // Store user in localStorage
      localStorage.setItem('currentUser', JSON.stringify(authenticatedUser));
      
      // Update current user subject
      this.currentUserSubject.next(authenticatedUser);

      return of(authenticatedUser);
    } else {
      throw new Error('Invalid username or password');
    }
  }

  /**
   * Logout method - clears user data and redirects to home
   */
  logout(): void {
    // Remove user from localStorage
    localStorage.removeItem('currentUser');
    
    // Update current user subject
    this.currentUserSubject.next(null);
    
    // Navigate to home page
    this.router.navigate(['/']);
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.currentUserValue !== null;
  }

  /**
   * Check if current user has admin role
   */
  isAdmin(): boolean {
    const user = this.currentUserValue;
    return user !== null && user.role === UserRole.ADMIN;
  }

  /**
   * Generate mock JWT token (for demonstration purposes)
   * In production, JWT is generated and validated by backend
   */
  private generateMockJWT(user: any): string {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
      sub: user.id,
      username: user.username,
      role: user.role,
      iat: Date.now(),
      exp: Date.now() + 3600000 // 1 hour expiration
    }));
    const signature = btoa('mock-signature');
    
    return `${header}.${payload}.${signature}`;
  }

  /**
   * Validate JWT token (mock implementation)
   */
  validateToken(token: string): boolean {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return false;
      
      const payload = JSON.parse(atob(parts[1]));
      return payload.exp > Date.now();
    } catch {
      return false;
    }
  }
}
