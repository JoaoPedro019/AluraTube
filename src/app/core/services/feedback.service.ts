import { Injectable } from '@angular/core';
import { of, Observable, Subject } from 'rxjs';
import { Feedback } from '../models/feedback.model';
import { SentimentResult } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private mockFeedbacks: Feedback[] = [
    {
      id: '1',
      authorId: 'i1',
      targetId: 'c1',
      targetType: 'STUDENT',
      content: 'O estudante demonstrou excelente proatividade durante o projeto.',
      score: 5,
      categories: ['PROACTIVITY', 'TEAMWORK'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'proatividade'],
        suggestions: [],
        biasWarnings: []
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'ANALYZED'
    }
  ];

  getFeedbacks(): Observable<Feedback[]> {
    return of(this.mockFeedbacks);
  }

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback = {
      ...feedback,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED' as const
    } as Feedback;
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }

  getSentimentPreview(content: string): Observable<SentimentResult> {
    const score = Math.random();
    return of({
      classification: score > 0.6 ? 'POSITIVE' : score < 0.4 ? 'NEGATIVE' : 'NEUTRAL',
      score: score,
      keywords: ['exemplo', 'teste'],
      suggestions: ['Tente ser mais específico sobre as habilidades técnicas.'],
      biasWarnings: []
    });
  }
}
