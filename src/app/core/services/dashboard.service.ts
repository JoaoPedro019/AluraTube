import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private mockMetrics: DashboardMetrics = {
    totalFeedbacks: 156,
    averageScore: 4.2,
    sentimentDistribution: {
      positive: 65,
      neutral: 25,
      negative: 10
    },
    dropoutRisk: [
      {
        studentId: 's1',
        studentName: 'Carlos Oliveira',
        dropoutProbability: 0.85,
        riskFactors: ['Baixa frequência', 'Queda de produtividade', 'Sentiment negativo no feedback']
      },
      {
        studentId: 's2',
        studentName: 'Ana Clara',
        dropoutProbability: 0.45,
        riskFactors: ['Menor engajamento no chat']
      }
    ],
    topIssues: ['Comunicação assíncrona', 'Dificuldade com tecnologias específicas'],
    qualityScore: 88
  };

  getMetrics(): Observable<DashboardMetrics> {
    return of(this.mockMetrics);
  }
}
