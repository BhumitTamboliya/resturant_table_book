/**
 * Application Routes Configuration
 * Defines all routes with lazy loading and guards
 */

import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  // Home route
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
    title: 'Home - SmartDine'
  },
  
  // Menu route
  {
    path: 'menu',
    loadComponent: () => import('./pages/menu/menu.component').then(m => m.MenuComponent),
    title: 'Menu - SmartDine'
  },
  
  // About route
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent),
    title: 'About Us - SmartDine'
  },
  
  // Feedback route
  {
    path: 'feedback',
    loadComponent: () => import('./pages/feedback/feedback.component').then(m => m.FeedbackComponent),
    title: 'Feedback - SmartDine'
  },
  
  // Book Table route
  {
    path: 'book-table',
    loadComponent: () => import('./pages/booking-form/booking-form.component').then(m => m.BookingFormComponent),
    title: 'Book a Table - SmartDine'
  },
  
  // Admin routes
  {
    path: 'admin',
    children: [
      // Admin login route
      {
        path: 'login',
        loadComponent: () => import('./pages/admin/login/login.component').then(m => m.LoginComponent),
        title: 'Admin Login - SmartDine'
      },
      
      // Admin dashboard route - protected by adminGuard
      {
        path: 'dashboard',
        loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(m => m.DashboardComponent),
        canActivate: [adminGuard],
        title: 'Admin Dashboard - SmartDine'
      }
    ]
  },
  
  // Wildcard route - redirect to home
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];
