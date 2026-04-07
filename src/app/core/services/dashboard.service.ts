import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private mockMetrics: DashboardMetrics = {
    totalFeedbacks: 156,
    averageScore: 4.2,
    sentimentDistribution: { positive: 120, negative: 15, neutral: 21 },
    dropoutRisk: [
      {
        studentId: 's1',
        studentName: 'João Silva',
        dropoutProbability: 0.85,
        riskFactors: ['Faltas recorrentes', 'Feedbacks negativos da empresa']
      },
      {
        studentId: 's2',
        studentName: 'Maria Santos',
        dropoutProbability: 0.45,
        riskFactors: ['Score de competência técnica abaixo da média']
      }
    ],
    topIssues: ['Suporte técnico', 'Pontualidade', 'Comunicação remota'],
    qualityScore: 88
  };

  getMetrics(): Observable<DashboardMetrics> {
    return of(this.mockMetrics);
  }
}
