import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Feedback } from '../models/feedback.model';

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
      content: 'Estudante muito dedicado e pontual.',
      score: 5,
      categories: ['PUNCTUALITY', 'PROACTIVITY'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['dedicado', 'pontual'],
        suggestions: [],
        biasWarnings: []
      },
      status: 'ANALYZED',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  getFeedbacks(): Observable<Feedback[]> {
    return of(this.mockFeedbacks);
  }

  getFeedbackById(id: string): Observable<Feedback | undefined> {
    return of(this.mockFeedbacks.find(f => f.id === id));
  }

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback: Feedback = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: 'currentUser',
      targetId: feedback.targetId || '',
      targetType: feedback.targetType || 'STUDENT',
      content: feedback.content || '',
      score: feedback.score || 0,
      categories: feedback.categories || [],
      status: 'SUBMITTED',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }
}
