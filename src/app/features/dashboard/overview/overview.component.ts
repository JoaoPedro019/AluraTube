import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { ChartsComponent } from '../charts/charts.component';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, ChartsComponent, ScoreGaugeComponent],
  template: `
    <div class="dashboard-overview">
      <h1>Dashboard de IA e Feedback</h1>

      <div class="metrics-grid" *ngIf="metrics">
        <div class="metric-card">
          <span class="label">Total Feedbacks</span>
          <span class="value">{{ metrics.totalFeedbacks }}</span>
        </div>
        <div class="metric-card">
          <span class="label">Média de Score</span>
          <span class="value">{{ metrics.averageScore }}/5</span>
        </div>
        <div class="metric-card">
          <span class="label">Score de Qualidade</span>
          <app-score-gauge [score]="metrics.qualityScore" label="Qualidade"></app-score-gauge>
        </div>
      </div>

      <div class="main-grid" *ngIf="metrics">
        <div class="chart-section">
          <h3>Distribuição de Sentimento</h3>
          <app-charts [data]="metrics.sentimentDistribution"></app-charts>
        </div>

        <div class="risk-section">
          <h3>Estudantes em Risco</h3>
          <div class="risk-list">
            <div class="risk-item" *ngFor="let student of metrics.dropoutRisk">
              <div class="risk-header">
                <span class="student-name">{{ student.studentName }}</span>
                <span class="risk-prob" [ngClass]="student.dropoutProbability > 0.6 ? 'high' : 'med'">
                  {{ student.dropoutProbability | percent }} de risco
                </span>
              </div>
              <ul class="risk-factors">
                <li *ngFor="let factor of student.riskFactors">{{ factor }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .metric-card {
      background: var(--surface-card);
      padding: 1.5rem;
      border-radius: 8px;
      border: 1px solid var(--surface-border);
      display: flex;
      flex-direction: column;
    }
    .metric-card .label { font-size: 0.875rem; color: var(--text-color-secondary); }
    .metric-card .value { font-size: 1.5rem; font-weight: 700; }

    .main-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1.5rem;
    }
    .chart-section, .risk-section {
      background: var(--surface-card);
      padding: 1.5rem;
      border-radius: 8px;
      border: 1px solid var(--surface-border);
    }
    .risk-item {
      padding: 1rem;
      border-bottom: 1px solid var(--surface-border);
    }
    .risk-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }
    .student-name { font-weight: 600; }
    .risk-prob.high { color: #f44336; font-weight: 700; }
    .risk-prob.med { color: #ff9800; font-weight: 700; }
    .risk-factors { font-size: 0.8rem; color: var(--text-color-secondary); }
  `]
})
export class OverviewComponent implements OnInit {
  metrics?: DashboardMetrics;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(m => this.metrics = m);
  }
}
