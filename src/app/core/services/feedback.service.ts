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
      authorId: 'i1',
      targetId: 'c1',
      targetType: 'STUDENT',
      content: 'Excelente desempenho técnico e boa comunicação.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'COMMUNICATION'],
      status: 'ANALYZED',
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'desempenho'],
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

  getFeedbackById(id: string): Observable<Feedback | undefined> {
    return of(this.mockFeedbacks.find(f => f.id === id));
  }

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback = {
      ...feedback,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date()
    } as Feedback;
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }
}
