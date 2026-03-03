import { SentimentResult } from './sentiment.model';

export type FeedbackCategory =
  | 'TECHNICAL_SKILLS'
  | 'COMMUNICATION'
  | 'PUNCTUALITY'
  | 'PROACTIVITY'
  | 'TEAMWORK';

export interface Feedback {
  id: string;
  authorId: string;
  targetId: string;
  targetType: 'STUDENT' | 'COMPANY' | 'SUPERVISOR';
  content: string;
  score: number;                        // 1-5
  categories: FeedbackCategory[];
  sentimentAnalysis?: SentimentResult;
  createdAt: Date;
  updatedAt: Date;
  status: 'DRAFT' | 'SUBMITTED' | 'ANALYZED';
}
