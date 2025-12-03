import { apiClient } from './client';
import { Document } from '../types/case';

export const documentsApi = {
  // Upload document to case
  async uploadDocument(
    caseId: string,
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<Document> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.getInstance().post(
      `/cases/${caseId}/documents`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: (progressEvent) => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            onProgress(progress);
          }
        },
      }
    );

    return response.data;
  },

  // Get all documents for a case
  async getDocuments(caseId: string): Promise<Document[]> {
    return apiClient.get(`/cases/${caseId}/documents`);
  },

  // Get single document
  async getDocument(caseId: string, documentId: string): Promise<Document> {
    return apiClient.get(`/cases/${caseId}/documents/${documentId}`);
  },

  // Delete document
  async deleteDocument(caseId: string, documentId: string): Promise<void> {
    return apiClient.delete(`/cases/${caseId}/documents/${documentId}`);
  },

  // Download document
  async downloadDocument(caseId: string, documentId: string): Promise<Blob> {
    const response = await apiClient.getInstance().get(
      `/cases/${caseId}/documents/${documentId}/download`,
      {
        responseType: 'blob',
      }
    );
    return response.data;
  },
};
