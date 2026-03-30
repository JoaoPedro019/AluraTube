import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Feedback, SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private feedbacks: Feedback[] = [
    {
      id: 'f1',
      authorId: 'u1',
      targetId: 's1',
      targetType: 'STUDENT',
      content: 'O estudante demonstrou excelente proatividade no projeto.',
      score: 5,
      categories: ['PROACTIVITY', 'TEAMWORK'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'proatividade'],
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
      targetId: 's1',
      targetType: 'STUDENT',
      content: 'Precisa melhorar a pontualidade nas entregas.',
      score: 3,
      categories: ['PUNCTUALITY'],
      sentimentAnalysis: {
        classification: 'NEUTRAL',
        score: 0.5,
        keywords: ['melhorar', 'pontualidade'],
        suggestions: [],
        biasWarnings: []
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'ANALYZED'
    }
  ];

  getFeedbacks(): Observable<Feedback[]> {
    return of(this.feedbacks);
  }

  getFeedbackById(id: string): Observable<Feedback | undefined> {
    return of(this.feedbacks.find(f => f.id === id));
  }

  saveFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback: Feedback = {
      ...feedback as Feedback,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED'
    };
    this.feedbacks.push(newFeedback);
    return of(newFeedback);
  }

  getSentimentPreview(content: string): Observable<SentimentResult> {
    const isNegative = content.toLowerCase().includes('ruim') || content.toLowerCase().includes('falhou');
    const isPositive = content.toLowerCase().includes('ótimo') || content.toLowerCase().includes('excelente') || content.toLowerCase().includes('bom');

    return of({
      classification: isPositive ? 'POSITIVE' : (isNegative ? 'NEGATIVE' : 'NEUTRAL'),
      score: isPositive ? 0.9 : (isNegative ? 0.1 : 0.5),
      keywords: [],
      suggestions: isNegative ? ['Tente focar em sugestões construtivas para melhoria.'] : [],
      biasWarnings: []
    });
  }

  getWritingAssistant(content: string): Observable<string[]> {
    return of([
      'Considere usar termos mais profissionais como "oportunidade de melhoria"',
      'Adicione exemplos específicos para embasar seu feedback'
    ]);
  }
}
