import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/feedback.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, ChartModule, TableModule, TagModule],
  template: `
    <div class="p-4" *ngIf="metrics$ | async as metrics">
      <h1 class="text-3xl font-bold mb-4">Dashboard de Feedback</h1>

      <div class="grid mb-4">
        <div class="col-12 md:col-3">
          <p-card header="Total de Feedbacks">
            <div class="text-4xl font-bold">{{ metrics.totalFeedbacks }}</div>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Média de Score">
            <div class="text-4xl font-bold text-primary">{{ metrics.averageScore }} / 5</div>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Qualidade Geral">
            <div class="text-4xl font-bold text-success">{{ metrics.qualityScore }}%</div>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Estudantes em Risco">
            <div class="text-4xl font-bold text-danger">{{ metrics.dropoutRisk.length }}</div>
          </p-card>
        </div>
      </div>

      <div class="grid mb-4">
        <div class="col-12 md:col-6">
          <p-card header="Distribuição de Sentimento">
            <p-chart type="pie" [data]="sentimentChartData" />
          </p-card>
        </div>
        <div class="col-12 md:col-6">
          <p-card header="Alertas Preditivos de Evasão">
            <p-table [value]="metrics.dropoutRisk" [responsiveLayout]="'scroll'">
              <ng-template pTemplate="header">
                <tr>
                  <th>Estudante</th>
                  <th>Probabilidade</th>
                  <th>Fatores</th>
                </tr>
              </ng-template>
              <ng-template pTemplate="body" let-risk>
                <tr>
                  <td class="font-bold">{{ risk.studentName }}</td>
                  <td>
                    <div class="flex align-items-center gap-2">
                       <p-progressbar [value]="risk.dropoutProbability * 100" [showValue]="false" class="flex-grow-1" [style]="{'height': '6px'}" [color]="getRiskColor(risk.dropoutProbability)" />
                       <span class="font-bold">{{ risk.dropoutProbability | percent }}</span>
                    </div>
                  </td>
                  <td>
                    <div *ngFor="let factor of risk.riskFactors" class="text-sm text-600 mb-1">• {{ factor }}</div>
                  </td>
                </tr>
              </ng-template>
            </p-table>
          </p-card>
        </div>
      </div>

      <div class="grid">
        <div class="col-12">
          <p-card header="Principais Problemas Identificados pela IA">
            <div class="flex flex-wrap gap-2">
              <p-tag *ngFor="let issue of metrics.topIssues" [value]="issue" severity="warn" />
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class DashboardOverviewComponent implements OnInit {
  metrics$!: Observable<DashboardMetrics>;
  sentimentChartData: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.metrics$ = this.dashboardService.getMetrics();
    this.metrics$.subscribe(m => {
      this.sentimentChartData = {
        labels: ['Positivo', 'Neutro', 'Negativo'],
        datasets: [
          {
            data: [m.sentimentDistribution.positive, m.sentimentDistribution.neutral, m.sentimentDistribution.negative],
            backgroundColor: ['var(--green-500)', 'var(--gray-500)', 'var(--red-500)']
          }
        ]
      };
    });
  }

  getRiskColor(prob: number): string {
    if (prob >= 0.7) return 'var(--red-500)';
    if (prob >= 0.4) return 'var(--orange-500)';
    return 'var(--green-500)';
  }
}
