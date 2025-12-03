export interface User {
  id: string;
  fnr: string;
  name: string;
  email?: string;
  phone?: string;
  role: 'user' | 'admin';
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  fnr: string;
}
