import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    return of({
      totalFeedbacks: 1250,
      averageScore: 4.2,
      sentimentDistribution: { positive: 850, negative: 150, neutral: 250 },
      dropoutRisk: [
        { studentId: 's1', studentName: 'João Silva', dropoutProbability: 0.85, riskFactors: ['Baixo engajamento', 'Feedbacks negativos'] },
        { studentId: 's2', studentName: 'Maria Santos', dropoutProbability: 0.70, riskFactors: ['Faltas recorrentes'] }
      ],
      topIssues: ['Comunicação', 'Pontualidade', 'Conhecimento Técnico'],
      qualityScore: 88
    });
  }
}
