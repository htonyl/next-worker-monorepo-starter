// User types
export interface User {
  id: string;
  name: string;
  createdAt: string;
}

// Admin types
export type AdminRole = "super_admin" | "admin" | "viewer";

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: AdminUser;
}