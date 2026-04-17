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
      authorId: 's1',
      targetId: 'st1',
      targetType: 'STUDENT',
      content: 'O estudante demonstrou excelente proatividade durante o projeto.',
      score: 5,
      categories: ['PROACTIVITY', 'TECHNICAL_SKILLS'],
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
      authorId: 'c1',
      targetId: 'st1',
      targetType: 'STUDENT',
      content: 'Precisa melhorar um pouco a comunicação em reuniões de time.',
      score: 3,
      categories: ['COMMUNICATION', 'TEAMWORK'],
      sentimentAnalysis: {
        classification: 'NEUTRAL',
        score: 0.5,
        keywords: ['comunicação', 'melhorar'],
        suggestions: ['Tente ser mais assertivo nas reuniões.'],
        biasWarnings: []
      },
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 172800000),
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
      authorId: 'current-user',
      targetId: feedback.targetId || '',
      targetType: feedback.targetType || 'STUDENT',
      content: feedback.content || '',
      score: feedback.score || 0,
      categories: feedback.categories || [],
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED',
      ...feedback
    };
    this.mockFeedbacks.unshift(newFeedback);
    return of(newFeedback);
  }
}
