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
    sentimentDistribution: { positive: 110, negative: 14, neutral: 30 },
    dropoutRisk: [
      { studentId: 's10', studentName: 'João Silva', dropoutProbability: 0.75, riskFactors: ['Frequência baixa', 'Feedback negativo recente'] },
      { studentId: 's12', studentName: 'Maria Gomes', dropoutProbability: 0.60, riskFactors: ['Baixo engajamento'] }
    ],
    topIssues: ['Prazos de entrega', 'Dificuldades técnicas com Angular'],
    qualityScore: 82
  };

  getDashboardMetrics(): Observable<DashboardMetrics> {
    return of(this.mockMetrics);
  }
}
