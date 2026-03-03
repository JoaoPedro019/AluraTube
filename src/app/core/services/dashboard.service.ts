import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    return of({
      totalFeedbacks: 150,
      averageScore: 4.2,
      sentimentDistribution: { positive: 120, negative: 10, neutral: 20 },
      dropoutRisk: [
        { studentId: 's2', studentName: 'Carlos Oliveira', dropoutProbability: 0.85, riskFactors: ['Baixo engajamento', 'Feedbacks negativos recentes'] }
      ],
      topIssues: ['Comunicação', 'Pontualidade'],
      qualityScore: 88
    });
  }
}
