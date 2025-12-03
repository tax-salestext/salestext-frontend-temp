import { apiClient } from './client';
import { User, AuthResponse, LoginRequest } from '../types/user';

export const authApi = {
  // BankID login - initiate authentication
  async initiateBankIdLogin(): Promise<{ loginUrl: string; sessionId: string }> {
    return apiClient.post('/auth/bankid/initiate');
  },

  // Check BankID authentication status
  async checkBankIdStatus(sessionId: string): Promise<AuthResponse | { status: 'pending' }> {
    return apiClient.get(`/auth/bankid/status/${sessionId}`);
  },

  // Mock login for development (hvis backend har det)
  async mockLogin(fnr: string): Promise<AuthResponse> {
    return apiClient.post('/auth/mock-login', { fnr });
  },

  // Get current user
  async getCurrentUser(): Promise<User> {
    return apiClient.get('/auth/me');
  },

  // Logout
  async logout(): Promise<void> {
    apiClient.logout();
  },
};
