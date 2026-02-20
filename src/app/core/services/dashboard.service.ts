import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    const mockMetrics: DashboardMetrics = {
      totalFeedbacks: 150,
      averageScore: 4.2,
      sentimentDistribution: { positive: 100, negative: 20, neutral: 30 },
      dropoutRisk: [
        {
          studentId: 's1',
          studentName: 'Carlos Oliveira',
          dropoutProbability: 0.75,
          riskFactors: ['Baixa frequência', 'Feedback negativo da empresa']
        },
        {
          studentId: 's2',
          studentName: 'Juliana Lima',
          dropoutProbability: 0.45,
          riskFactors: ['Desempenho técnico abaixo da média']
        }
      ],
      topIssues: ['Comunicação', 'Pontualidade'],
      qualityScore: 88
    };
    return of(mockMetrics);
  }
}
