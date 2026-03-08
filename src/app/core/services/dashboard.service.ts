import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    const metrics: DashboardMetrics = {
      totalFeedbacks: 124,
      averageScore: 4.2,
      sentimentDistribution: { positive: 85, negative: 15, neutral: 24 },
      dropoutRisk: [
        {
          studentId: 's1',
          studentName: 'Ana Clara',
          dropoutProbability: 0.15,
          riskFactors: ['Absence in last 2 meetings']
        },
        {
          studentId: 's2',
          studentName: 'Mateus Oliveira',
          dropoutProbability: 0.75,
          riskFactors: ['Poor feedback in technical skills', 'High absenteeism']
        }
      ],
      topIssues: ['Punctuality', 'Technical Knowledge'],
      qualityScore: 88
    };
    return of(metrics);
  }
}
