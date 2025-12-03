import { apiClient } from './client';
import { Case, CreateCaseRequest, UpdateCaseRequest } from '../types/case';

export const casesApi = {
  // Get all cases for current user
  async getCases(): Promise<{ cases: Case[]; total: number }> {
    return apiClient.get('/cases');
  },

  // Get single case by ID
  async getCase(caseId: string): Promise<Case> {
    return apiClient.get(`/cases/${caseId}`);
  },

  // Create new case
  async createCase(data: CreateCaseRequest): Promise<Case> {
    return apiClient.post('/cases', data);
  },

  // Update case
  async updateCase(caseId: string, data: UpdateCaseRequest): Promise<Case> {
    return apiClient.patch(`/cases/${caseId}`, data);
  },

  // Delete case
  async deleteCase(caseId: string): Promise<void> {
    return apiClient.delete(`/cases/${caseId}`);
  },

  // Request AI analysis for case
  async requestAnalysis(caseId: string): Promise<void> {
    return apiClient.post(`/cases/${caseId}/analyze`);
  },

  // Get case statistics
  async getCaseStats(): Promise<{
    total: number;
    byStatus: Record<string, number>;
    totalEstimatedLoss: number;
  }> {
    return apiClient.get('/cases/stats');
  },
};
