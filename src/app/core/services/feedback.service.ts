import { Injectable } from '@angular/core';
import { of, Observable, Subject } from 'rxjs';
import { Feedback, SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private mockFeedbacks: Feedback[] = [
    {
      id: 'f1',
      authorId: 'a1',
      targetId: 's1',
      targetType: 'STUDENT',
      content: 'Excelente desempenho técnico e boa proatividade.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'PROACTIVITY'],
      status: 'ANALYZED',
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'proatividade'],
        suggestions: [],
        biasWarnings: []
      },
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  getFeedbacks(): Observable<Feedback[]> {
    return of(this.mockFeedbacks);
  }

  submitFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback = { ...feedback, id: Math.random().toString(), createdAt: new Date(), updatedAt: new Date(), status: 'SUBMITTED' } as Feedback;
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }
}

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(content: string): Observable<SentimentResult> {
    const score = Math.random();
    return of({
      classification: score > 0.6 ? 'POSITIVE' : (score > 0.3 ? 'NEUTRAL' : 'NEGATIVE'),
      score: score,
      keywords: ['exemplo', 'mock'],
      suggestions: ['Tente ser mais específico.'],
      biasWarnings: []
    });
  }
}
