export type CaseStatus = 
  | 'draft'
  | 'pending_documents'
  | 'documents_uploaded'
  | 'analyzing'
  | 'analysis_complete'
  | 'pending_consent'
  | 'consent_granted'
  | 'fetching_tax_data'
  | 'tax_data_received'
  | 'review_ready'
  | 'approved'
  | 'rejected'
  | 'submitted_to_skatteetaten'
  | 'completed';

export interface Case {
  id: string;
  userId: string;
  organizationNumber: string;
  companyName: string;
  bankruptcyYear: number;
  estimatedLoss: number;
  status: CaseStatus;
  createdAt: string;
  updatedAt: string;
  documents?: Document[];
  analysis?: AIAnalysis;
  taxData?: TaxData;
}

export interface Document {
  id: string;
  caseId: string;
  filename: string;
  fileType: string;
  fileSize: number;
  s3Key: string;
  uploadedAt: string;
  processedAt?: string;
  extractedText?: string;
}

export interface AIAnalysis {
  id: string;
  caseId: string;
  meetsBusinessActivityCriteria: boolean;
  confidenceScore: number;
  reasoning: string;
  supportingEvidence: string[];
  concerns: string[];
  recommendation: 'approve' | 'reject' | 'needs_review';
  createdAt: string;
}

export interface TaxData {
  id: string;
  caseId: string;
  year: number;
  taxableIncome?: number;
  capitalLosses?: number;
  capitalGains?: number;
  shareholding?: number;
  rawData: any;
  fetchedAt: string;
}

export interface CreateCaseRequest {
  organizationNumber: string;
  companyName: string;
  bankruptcyYear: number;
  estimatedLoss: number;
}

export interface UpdateCaseRequest {
  status?: CaseStatus;
  estimatedLoss?: number;
}
