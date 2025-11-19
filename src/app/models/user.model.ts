/**
 * User Model - Represents authenticated users
 * Used for authentication and authorization
 */

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  token?: string;
}

/**
 * User Role enum for role-based access control
 */
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

/**
 * Login credentials interface
 */
export interface LoginCredentials {
  username: string;
  password: string;
}
