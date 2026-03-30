import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    return of({
      totalFeedbacks: 125,
      averageScore: 4.2,
      sentimentDistribution: { positive: 85, negative: 15, neutral: 25 },
      dropoutRisk: [
        {
          studentId: 's101',
          studentName: 'Roberto Almeida',
          dropoutProbability: 0.75,
          riskFactors: ['Faltas recorrentes', 'Feedback negativo de supervisores']
        },
        {
          studentId: 's102',
          studentName: 'Letícia Lima',
          dropoutProbability: 0.60,
          riskFactors: ['Queda no desempenho acadêmico']
        }
      ],
      topIssues: ['Comunicação Interpessoal', 'Gestão de Tempo'],
      qualityScore: 88
    });
  }
}
