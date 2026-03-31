import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private mockMetrics: DashboardMetrics = {
    totalFeedbacks: 154,
    averageScore: 4.2,
    sentimentDistribution: {
      positive: 110,
      negative: 24,
      neutral: 20
    },
    dropoutRisk: [
      {
        studentId: 'st1',
        studentName: 'João Silva',
        dropoutProbability: 0.75,
        riskFactors: ['Baixa pontuação em comunicação', '3 feedbacks negativos seguidos']
      },
      {
        studentId: 'st2',
        studentName: 'Maria Santos',
        dropoutProbability: 0.42,
        riskFactors: ['Recentemente caiu de 5 para 3 em pontuação']
      }
    ],
    topIssues: ['Comunicação', 'Pontualidade', 'Integração de Equipe'],
    qualityScore: 88
  };

  getMetrics(): Observable<DashboardMetrics> {
    return of(this.mockMetrics);
  }

  getStudentRisk(studentId: string): Observable<any> {
    const risk = this.mockMetrics.dropoutRisk.find(r => r.studentId === studentId);
    return of(risk);
  }
}
