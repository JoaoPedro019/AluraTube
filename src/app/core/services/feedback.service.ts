import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Feedback, SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private mockFeedbacks: Feedback[] = [
    {
      id: 'f1',
      authorId: 'u1',
      targetId: 's1',
      targetType: 'STUDENT',
      content: 'O estudante demonstrou grande evolução técnica este mês.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'PROACTIVITY'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['evolução', 'técnica', 'grande'],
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

  getSentimentPreview(content: string): Observable<SentimentResult> {
    const score = Math.random();
    const classification = score > 0.6 ? 'POSITIVE' : (score < 0.4 ? 'NEGATIVE' : 'NEUTRAL');

    return of({
      classification,
      score,
      keywords: content.split(' ').slice(0, 3),
      suggestions: ['Tente ser mais específico sobre as competências técnicas.'],
      biasWarnings: []
    });
  }

  submitFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback: Feedback = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: 'u1',
      targetId: feedback.targetId || 's1',
      targetType: feedback.targetType || 'STUDENT',
      content: feedback.content || '',
      score: feedback.score || 3,
      categories: feedback.categories || [],
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED'
    };
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }
}
