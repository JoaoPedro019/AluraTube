import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private mockMetrics: DashboardMetrics = {
    totalFeedbacks: 150,
    averageScore: 4.2,
    sentimentDistribution: { positive: 100, neutral: 30, negative: 20 },
    dropoutRisk: [
      { studentId: 's10', studentName: 'Carlos Mendonça', dropoutProbability: 0.75, riskFactors: ['Low engagement', 'Negative sentiment in last feedback'] }
    ],
    topIssues: ['Technical gaps', 'Punctuality'],
    qualityScore: 85
  };

  getMetrics(): Observable<DashboardMetrics> {
    return of(this.mockMetrics);
  }
}
