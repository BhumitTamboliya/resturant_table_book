/**
 * Admin Login Component
 * Handles authentication with JWT-based role check
 */

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { LoginCredentials } from '../../../models/user.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  // Login credentials with two-way binding
  credentials: LoginCredentials = {
    username: '',
    password: ''
  };

  // Component state
  isLoading: boolean = false;
  errorMessage: string = '';
  returnUrl: string = '/';
  showPassword: boolean = false;

  // Demo credentials info
  demoCredentials = [
    { username: 'admin', password: 'admin123', role: 'Admin' },
    { username: 'user', password: 'user123', role: 'User' }
  ];

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    // Get return URL from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  /**
   * Handle login form submission
   */
  onSubmit(form: any): void {
    // Validate form
    if (form.invalid) {
      Object.keys(form.controls).forEach(key => {
        form.controls[key].markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    try {
      // Attempt login
      this.authService.login(this.credentials).subscribe({
        next: (user) => {
          console.log('Login successful:', user);
          this.isLoading = false;
          
          // Redirect based on user role
          if (user.role === 'admin') {
            this.router.navigate(['/admin/dashboard']);
          } else {
            this.router.navigate([this.returnUrl]);
          }
        },
        error: (error) => {
          console.error('Login error:', error);
          this.errorMessage = error.message || 'Login failed. Please try again.';
          this.isLoading = false;
        }
      });
    } catch (error: any) {
      this.errorMessage = error.message || 'Invalid username or password';
      this.isLoading = false;
    }
  }

  /**
   * Toggle password visibility
   */
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  /**
   * Fill demo credentials
   */
  useDemoCredentials(username: string, password: string): void {
    this.credentials.username = username;
    this.credentials.password = password;
  }
}
