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
        { studentId: 'std2', studentName: 'Maria Oliveira', dropoutProbability: 0.15, riskFactors: ['Baixa frequência'] }
      ],
      topIssues: ['Comunicação', 'Pontualidade'],
      qualityScore: 88
    });
  }
}
