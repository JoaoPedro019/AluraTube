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
      sentimentDistribution: { positive: 100, negative: 20, neutral: 30 },
      dropoutRisk: [
        {
          studentId: 's1',
          studentName: 'João Silva',
          dropoutProbability: 0.75,
          riskFactors: ['Baixa pontuação em feedbacks recentes', 'Muitas faltas']
        }
      ],
      topIssues: ['Comunicação', 'Pontualidade'],
      qualityScore: 88
    });
  }
}
