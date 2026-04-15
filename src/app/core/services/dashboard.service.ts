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
      sentimentDistribution: { positive: 100, negative: 20, neutral: 30 },
      dropoutRisk: [
        { studentId: 's1', studentName: 'Carlos Mendonça', dropoutProbability: 0.85, riskFactors: ['Baixa frequência', 'Feedbacks negativos'] }
      ],
      topIssues: ['Comunicação Interpessoal', 'Pontualidade'],
      qualityScore: 88
    });
  }
}
