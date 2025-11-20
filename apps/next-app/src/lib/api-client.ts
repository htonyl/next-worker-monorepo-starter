import type { User, AdminUser, AuthResponse } from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787";

class APIClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem("token", token);
    } else {
      localStorage.removeItem("token");
    }
  }

  getToken(): string | null {
    if (this.token) return this.token;
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("token");
    }
    return this.token;
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options?.headers,
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async setup(data: {
    email: string;
    name: string;
    password: string;
    setupSecret: string;
  }): Promise<{ message: string; admin: AdminUser }> {
    return this.request("/admin/auth/setup", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>("/admin/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    this.setToken(response.token);
    return response;
  }

  async getMe(): Promise<{ user: AdminUser }> {
    return this.request("/admin/auth/me");
  }

  async refresh(): Promise<{ token: string }> {
    const response = await this.request<{ token: string }>(
      "/admin/auth/refresh",
      {
        method: "POST",
      }
    );
    this.setToken(response.token);
    return response;
  }

  logout() {
    this.setToken(null);
  }

  // Users endpoints
  async listUsers(): Promise<User[]> {
    return this.request("/admin/users-list");
  }

  async getUser(lineId: string): Promise<User> {
    return this.request(`/admin/users/${lineId}`);
  }

  async updateUser(
    lineId: string,
    data: {
      name?: string;
      phoneNumber?: string;
      accountManager?: string;
    }
  ): Promise<User> {
    return this.request(`/admin/users/${lineId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  // Admin Users
  async listAdminUsers(): Promise<AdminUser[]> {
    return this.request("/admin/admin-users");
  }

  async createAdminUser(data: {
    email: string;
    name: string;
    password: string;
    role?: string;
  }): Promise<AdminUser> {
    return this.request("/admin/admin-users", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getAdminUser(id: string): Promise<AdminUser> {
    return this.request(`/admin/admin-users/${id}`);
  }

  async updateAdminUser(
    id: string,
    data: {
      name?: string;
      email?: string;
      role?: string;
    }
  ): Promise<AdminUser> {
    return this.request(`/admin/admin-users/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async deleteAdminUser(id: string): Promise<{ success: boolean }> {
    return this.request(`/admin/admin-users/${id}`, {
      method: "DELETE",
    });
  }
}

export const apiClient = new APIClient();

