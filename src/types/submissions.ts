export interface MixSubmission {
  id: string;
  userId?: string;
  name: string;
  email: string;
  city: string;
  artistName?: string;
  instagram?: string;
  soundcloud?: string;
  mixUrl: string;
  genreIds: string[];
  bio?: string;
  notes?: string;
  submittedAt: string; // ISO
  status: "draft" | "submitted" | "reviewing" | "accepted" | "declined";
}

export interface MixSubmissionInput extends Omit<MixSubmission, 'id' | 'status' | 'submittedAt'> {}

export interface SubmissionResult {
  success: boolean;
  submissionId?: string;
  error?: string;
}
