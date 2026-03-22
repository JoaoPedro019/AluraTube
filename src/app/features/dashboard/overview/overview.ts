import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { ChartModule } from 'primeng/chart';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { TableModule } from 'primeng/table';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, ChartModule, CardModule, TagModule, TableModule, ScoreGaugeComponent],
  template: `
    <div class="dashboard-container" *ngIf="metrics">
      <h2 class="mb-4">Dashboard Preditivo de Retenção</h2>

      <div class="grid mb-4">
        <div class="col-12 md:col-6 lg:col-3">
          <p-card class="stat-card">
            <span class="stat-label">Total de Feedbacks</span>
            <div class="stat-value">{{ metrics.totalFeedbacks }}</div>
          </p-card>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <p-card class="stat-card">
            <span class="stat-label">Média de Nota</span>
            <div class="stat-value">{{ metrics.averageScore }} / 5</div>
          </p-card>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <p-card class="stat-card">
            <span class="stat-label">Qualidade Geral</span>
            <div class="stat-value text-primary">{{ metrics.qualityScore }}%</div>
          </p-card>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <p-card class="stat-card">
            <span class="stat-label">Alertas Críticos</span>
            <div class="stat-value text-danger">{{ metrics.dropoutRisk.length }}</div>
          </p-card>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 lg:col-7">
          <p-card header="Distribuição de Sentimento">
            <p-chart type="doughnut" [data]="sentimentChartData" [options]="chartOptions"></p-chart>
          </p-card>
        </div>
        <div class="col-12 lg:col-5">
          <p-card header="Estudantes em Risco de Evasão (IA Predição)">
            <p-table [value]="metrics.dropoutRisk" responsiveLayout="scroll">
              <ng-template pTemplate="header">
                <tr>
                  <th>Estudante</th>
                  <th>Probabilidade</th>
                  <th>Risco</th>
                </tr>
              </ng-template>
              <ng-template pTemplate="body" let-risk>
                <tr>
                  <td>{{ risk.studentName }}</td>
                  <td>
                      <app-score-gauge [score]="risk.dropoutProbability * 100" label=""></app-score-gauge>
                  </td>
                  <td>
                      <p-tag [value]="risk.dropoutProbability > 0.7 ? 'ALTO' : 'MÉDIO'"
                             [severity]="risk.dropoutProbability > 0.7 ? 'danger' : 'warn'"></p-tag>
                  </td>
                </tr>
              </ng-template>
            </p-table>
          </p-card>
        </div>
      </div>

      <div class="col-12 mt-4">
          <p-card header="Principais Tópicos Identificados">
              <div class="flex flex-wrap gap-2">
                  <p-tag *ngFor="let issue of metrics.topIssues" [value]="issue" severity="secondary" class="p-2"></p-tag>
              </div>
          </p-card>
      </div>
    </div>
  `,
  styles: [`
    .stat-label { color: var(--text-color-secondary); font-size: 0.9rem; font-weight: 500; text-transform: uppercase; }
    .stat-value { font-size: 2rem; font-weight: 700; margin-top: 0.5rem; }
    .text-primary { color: var(--primary-color); }
    .text-danger { color: #EF4444; }
    :host ::ng-deep .p-chart { max-height: 400px; margin: 0 auto; }
  `]
})
export class DashboardOverviewComponent implements OnInit {
  metrics: DashboardMetrics | null = null;
  sentimentChartData: any;
  chartOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.setupChart();
    });
  }

  setupChart() {
    if (!this.metrics) return;

    this.sentimentChartData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [
            this.metrics.sentimentDistribution.positive,
            this.metrics.sentimentDistribution.neutral,
            this.metrics.sentimentDistribution.negative
          ],
          backgroundColor: ['#22C55E', '#F59E0B', '#EF4444'],
          hoverBackgroundColor: ['#16A34A', '#D97706', '#DC2626']
        }
      ]
    };

    this.chartOptions = {
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    color: '#495057'
                }
            }
        }
    };
  }
}
