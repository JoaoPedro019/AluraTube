import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/all.models';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    const metrics: DashboardMetrics = {
      totalFeedbacks: 150,
      averageScore: 4.5,
      sentimentDistribution: { positive: 70, neutral: 20, negative: 10 },
      dropoutRisk: [
        {
          studentId: 's1',
          studentName: 'Lucas Oliveira',
          dropoutProbability: 0.75,
          riskFactors: ['Faltas recorrentes', 'Baixo engajamento']
        }
      ],
      topIssues: ['Comunicação', 'Pontualidade'],
      qualityScore: 88
    };
    return of(metrics);
  }
}
