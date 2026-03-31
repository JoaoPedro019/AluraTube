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

export interface Feedback {
  id: string;
  authorId: string;
  authorName?: string;
  targetId: string;
  targetName?: string;
  targetType: 'STUDENT' | 'COMPANY' | 'SUPERVISOR';
  content: string;
  score: number;                        // 1-5
  categories: FeedbackCategory[];
  sentimentAnalysis?: SentimentResult;
  createdAt: Date;
  updatedAt: Date;
  status: 'DRAFT' | 'SUBMITTED' | 'ANALYZED';
}
