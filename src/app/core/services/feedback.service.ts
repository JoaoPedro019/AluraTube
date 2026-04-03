import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Feedback, DashboardMetrics } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private mockFeedbacks: Feedback[] = [
    {
      id: '1',
      authorId: 's1',
      authorName: 'Pedro Supervisor',
      targetId: 'st1',
      targetName: 'Ana Estagiária',
      targetType: 'STUDENT',
      content: 'Ana tem demonstrado excelente proatividade nos projetos.',
      score: 5,
      categories: ['PROACTIVITY', 'COMMUNICATION'],
      sentimentAnalysis: {
        classification: 'POSITIVE',
        score: 0.95,
        keywords: ['excelente', 'proatividade'],
        suggestions: [],
        biasWarnings: []
      },
      status: 'ANALYZED',
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 172800000)
    }
  ];

  getFeedbacks(): Observable<Feedback[]> {
    return of(this.mockFeedbacks);
  }

  createFeedback(feedback: Partial<Feedback>): Observable<Feedback> {
    const newFeedback: Feedback = {
      ...feedback,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED'
    } as Feedback;
    this.mockFeedbacks.unshift(newFeedback);
    return of(newFeedback);
  }

  getMetrics(): Observable<DashboardMetrics> {
    return of({
      totalFeedbacks: 150,
      averageScore: 4.2,
      sentimentDistribution: { positive: 110, negative: 15, neutral: 25 },
      dropoutRisk: [
        { studentId: 'st2', studentName: 'Lucas Oliveira', dropoutProbability: 0.75, riskFactors: ['Baixo engajamento', 'Feedbacks negativos recentes'] }
      ],
      topIssues: ['Comunicação técnica', 'Pontualidade'],
      qualityScore: 88
    });
  }
}
