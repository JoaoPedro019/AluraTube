import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    return of({
      totalFeedbacks: 150,
      averageScore: 4.2,
      sentimentDistribution: { positive: 100, neutral: 30, negative: 20 },
      dropoutRisk: [
        { studentId: 's1', studentName: 'José Aluno', dropoutProbability: 0.85, riskFactors: ['Faltas frequentes', 'Baixo engajamento'] }
      ],
      topIssues: ['Comunicação', 'Pontualidade'],
      qualityScore: 88
    });
  }
}
