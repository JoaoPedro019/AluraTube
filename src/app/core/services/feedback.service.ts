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
      authorId: 'a1',
      targetId: 't1',
      targetType: 'STUDENT',
      content: 'Excelente desempenho nas tarefas de desenvolvimento backend. O estagiário demonstra rapidez e qualidade no código.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'PROACTIVITY'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'rapidez', 'qualidade'],
        suggestions: [],
        biasWarnings: []
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'ANALYZED'
    },
    {
      id: 'f2',
      authorId: 'a2',
      targetId: 't2',
      targetType: 'STUDENT',
      content: 'Precisa melhorar a pontualidade nas reuniões semanais.',
      score: 3,
      categories: ['PUNCTUALITY'],
      sentimentAnalysis: {
        classification: 'NEUTRAL',
        score: 0.5,
        keywords: ['pontualidade', 'melhorar'],
        suggestions: [],
        biasWarnings: []
      },
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 86400000),
      status: 'ANALYZED'
    }
  ];

  getFeedbacks(): Observable<Feedback[]> {
    return of(this.mockFeedbacks);
  }

  getFeedbackById(id: string): Observable<Feedback | undefined> {
    return of(this.mockFeedbacks.find(f => f.id === id));
  }

  submitFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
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
