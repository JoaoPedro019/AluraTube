import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private mockFeedbacks: Feedback[] = [
    {
      id: 'f1',
      authorId: 's1',
      authorName: 'Supervisor Ana',
      targetId: 'st1',
      targetName: 'João Estudante',
      targetType: 'STUDENT',
      content: 'Excelente desempenho nas tarefas de desenvolvimento front-end. Mostra muita iniciativa e aprende rápido.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'PROACTIVITY'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'iniciativa', 'aprende rápido'],
        suggestions: [],
        biasWarnings: []
      },
      createdAt: new Date(Date.now() - 86400000 * 2),
      updatedAt: new Date(Date.now() - 86400000 * 2),
      status: 'ANALYZED'
    },
    {
      id: 'f2',
      authorId: 'st1',
      authorName: 'João Estudante',
      targetId: 'c1',
      targetName: 'Empresa Tech',
      targetType: 'COMPANY',
      content: 'A empresa fornece bons equipamentos, mas a comunicação entre as equipes poderia ser melhor.',
      score: 3,
      categories: ['COMMUNICATION'],
      sentimentAnalysis: {
        classification: 'NEUTRAL',
        score: 0.5,
        keywords: ['bons equipamentos', 'comunicação', 'melhorar'],
        suggestions: ['Tente ser mais específico sobre quais equipes estão com falhas de comunicação.'],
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

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback: Feedback = {
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED',
      ...feedback
    } as Feedback;
    this.mockFeedbacks.unshift(newFeedback);
    return of(newFeedback);
  }
}
