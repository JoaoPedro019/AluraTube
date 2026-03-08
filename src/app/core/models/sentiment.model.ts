import { SentimentResult } from './feedback.model';

export interface SentimentHistory {
  id: string;
  feedbackId: string;
  result: SentimentResult;
  analyzedAt: Date;
}
