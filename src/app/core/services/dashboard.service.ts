import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { DashboardMetrics, StudentRisk } from '../models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  getMetrics(): Observable<DashboardMetrics> {
    return of({
      totalFeedbacks: 154,
      averageScore: 4.2,
      sentimentDistribution: { positive: 110, negative: 14, neutral: 30 },
      dropoutRisk: [
        { studentId: 's1', studentName: 'João Silva', dropoutProbability: 0.85, riskFactors: ['Baixo engajamento', 'Feedbacks negativos constantes'] },
        { studentId: 's2', studentName: 'Ana Souza', dropoutProbability: 0.65, riskFactors: ['Muitas faltas', 'Falta de proatividade'] }
      ],
      topIssues: ['Punctuality', 'Communication', 'Technical Skills'],
      qualityScore: 88
    });
  }

  getStudentRiskList(): Observable<StudentRisk[]> {
    return of([
      { studentId: 's1', studentName: 'João Silva', dropoutProbability: 0.85, riskFactors: ['Baixo engajamento', 'Feedbacks negativos constantes'] },
      { studentId: 's2', studentName: 'Ana Souza', dropoutProbability: 0.65, riskFactors: ['Muitas faltas', 'Falta de proatividade'] }
    ]);
  }
}
