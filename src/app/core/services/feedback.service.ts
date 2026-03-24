import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private feedbacks: Feedback[] = [
    {
      id: '1',
      authorId: 'a1',
      targetId: 's1',
      targetType: 'STUDENT',
      content: 'O estudante demonstrou excelente proatividade e facilidade em aprender novas ferramentas durante o estágio.',
      score: 5,
      categories: ['PROACTIVITY', 'TECHNICAL_SKILLS'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['proatividade', 'aprender', 'excelente'],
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

  saveFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback: Feedback = {
      ...feedback,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED'
    } as Feedback;
    this.feedbacks.push(newFeedback);
    return of(newFeedback);
  }
}
