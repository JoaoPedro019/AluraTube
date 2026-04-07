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
      targetId: 'u2',
      targetType: 'STUDENT',
      content: 'O estudante demonstrou excelente proatividade no projeto.',
      score: 5,
      categories: ['PROACTIVITY', 'TEAMWORK'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['proatividade', 'excelente'],
        suggestions: [],
        biasWarnings: []
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'ANALYZED'
    },
    {
      id: 'f2',
      authorId: 'u2',
      targetId: 'u3',
      targetType: 'COMPANY',
      content: 'A empresa poderia oferecer mais suporte técnico.',
      score: 3,
      categories: ['TECHNICAL_SKILLS'],
      sentimentAnalysis: {
        classification: 'NEUTRAL',
        score: 0.5,
        keywords: ['suporte'],
        suggestions: ['Adicione exemplos de onde sentiu falta de suporte.'],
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
    const newFeedback: Feedback = {
      id: Math.random().toString(36).substr(2, 9),
      ...feedback,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED'
    } as Feedback;
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }
}
