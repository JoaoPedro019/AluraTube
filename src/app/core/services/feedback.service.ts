import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Feedback, SentimentResult } from '../models/feedback.model';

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
      content: 'Excelente desempenho nas atividades técnicas. Demonstra grande proatividade e facilidade em trabalhar em equipe.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'PROACTIVITY', 'TEAMWORK'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'proatividade', 'equipe'],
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

  getFeedback(id: string): Observable<Feedback | undefined> {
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

  getSentimentPreview(content: string): Observable<SentimentResult> {
    // Simulação simples de análise de sentimento
    const score = content.length > 50 ? 0.8 : 0.5;
    const classification = score > 0.6 ? 'POSITIVE' : 'NEUTRAL';
    return of({
      classification,
      score,
      keywords: content.split(' ').slice(0, 3),
      suggestions: ['Tente ser mais específico sobre os pontos técnicos.'],
      biasWarnings: []
    });
  }
}
