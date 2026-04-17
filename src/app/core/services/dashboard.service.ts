import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    return of({
      totalFeedbacks: 154,
      averageScore: 4.2,
      sentimentDistribution: {
        positive: 65,
        neutral: 25,
        negative: 10
      },
      dropoutRisk: [
        {
          studentId: 'st1',
          studentName: 'Roberto Carlos',
          dropoutProbability: 0.75,
          riskFactors: ['Faltas frequentes', 'Baixo engajamento']
        },
        {
          studentId: 'st2',
          studentName: 'Luciana Mello',
          dropoutProbability: 0.45,
          riskFactors: ['Queda no desempenho técnico']
        }
      ],
      topIssues: ['Comunicação Interpessoal', 'Gestão de Tempo'],
      qualityScore: 88
    });
  }
}
