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
      content: 'Excellent performance during the internship.',
      score: 5,
      categories: ['TECHNICAL_SKILLS', 'PROACTIVITY'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excellent', 'performance'],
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

  getFeedback(id: string): Observable<Feedback | undefined> {
    return of(this.feedbacks.find(f => f.id === id));
  }

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback = { ...feedback, id: Math.random().toString(36).substr(2, 9), createdAt: new Date() } as Feedback;
    this.feedbacks.push(newFeedback);
    return of(newFeedback);
  }

  updateFeedback(id: string, feedback: Partial<Feedback>): Observable<Feedback> {
    const index = this.feedbacks.findIndex(f => f.id === id);
    this.feedbacks[index] = { ...this.feedbacks[index], ...feedback, updatedAt: new Date() };
    return of(this.feedbacks[index]);
  }

  deleteFeedback(id: string): Observable<void> {
    this.feedbacks = this.feedbacks.filter(f => f.id !== id);
    return of(void 0);
  }
}
