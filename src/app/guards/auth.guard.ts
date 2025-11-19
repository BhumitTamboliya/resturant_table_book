/**
 * Auth Guard
 * Protects routes that require authentication
 * Redirects unauthenticated users to login page
 */

import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is authenticated
  if (authService.isAuthenticated()) {
    return true;
  }

  // Redirect to login page with return URL
  router.navigate(['/admin/login'], { queryParams: { returnUrl: state.url } });
  return false;
};

/**
 * Admin Guard
 * Protects routes that require admin role
 * Redirects non-admin users to home page
 */
export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Check if user is authenticated and has admin role
  if (authService.isAuthenticated() && authService.isAdmin()) {
    return true;
  }

  // Redirect to home page
  router.navigate(['/']);
  return false;
};
