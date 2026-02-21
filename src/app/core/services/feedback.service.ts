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
      authorId: 'sup1',
      targetId: 'std1',
      targetType: 'STUDENT',
      content: 'Ótimo desempenho nas tarefas semanais.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'PROACTIVITY'],
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'ANALYZED',
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.9,
        keywords: ['desempenho', 'tarefas'],
        suggestions: [],
        biasWarnings: []
      }
    }
  ];

  getFeedbacks(): Observable<Feedback[]> {
    return of(this.mockFeedbacks);
  }

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback = { ...feedback, id: Math.random().toString(36).substr(2, 9), createdAt: new Date() } as Feedback;
    this.mockFeedbacks.push(newFeedback);
    return of(newFeedback);
  }
}
