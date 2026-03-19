import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Feedback } from '../models/all.models';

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
      content: 'O estudante demonstrou excelente proatividade durante o projeto.',
      score: 5,
      categories: ['PROACTIVITY', 'TEAMWORK'],
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'ANALYZED',
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'proatividade'],
        suggestions: [],
        biasWarnings: []
      }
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
