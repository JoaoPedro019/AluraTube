import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private mockFeedbacks: Feedback[] = [
    {
      id: '1',
      authorId: 'a1',
      targetId: 's1',
      targetType: 'STUDENT',
      content: 'O estudante demonstrou excelente proatividade e facilidade em aprender novas tecnologias.',
      score: 5,
      categories: ['PROACTIVITY', 'TECHNICAL_SKILLS'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['proatividade', 'excelente', 'aprender'],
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

  getFeedbackById(id: string): Observable<Feedback | undefined> {
    return of(this.mockFeedbacks.find(f => f.id === id));
  }

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback = {
      ...feedback,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED'
    } as Feedback;
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }
}
