export interface Feedback {
  id: string;
  authorId: string;
  authorName: string;
  targetId: string;
  targetName: string;
  targetType: 'STUDENT' | 'COMPANY' | 'SUPERVISOR';
  content: string;
  score: number;                        // 1-5
  categories: FeedbackCategory[];
  sentimentAnalysis?: SentimentResult;
  createdAt: Date;
  updatedAt: Date;
  status: 'DRAFT' | 'SUBMITTED' | 'ANALYZED';
}

export type FeedbackCategory =
  | 'TECHNICAL_SKILLS'
  | 'COMMUNICATION'
  | 'PUNCTUALITY'
  | 'PROACTIVITY'
  | 'TEAMWORK';

export interface SentimentResult {
  classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  score: number;                        // 0.0 - 1.0
  keywords: string[];
  suggestions: string[];                // Do assistente de redação
  biasWarnings: string[];
}

export interface DashboardMetrics {
  totalFeedbacks: number;
  averageScore: number;
  sentimentDistribution: { positive: number; negative: number; neutral: number };
  dropoutRisk: StudentRisk[];
  topIssues: string[];
  qualityScore: number;
}

export interface StudentRisk {
  studentId: string;
  studentName: string;
  dropoutProbability: number;           // 0.0 - 1.0
  riskFactors: string[];
}
