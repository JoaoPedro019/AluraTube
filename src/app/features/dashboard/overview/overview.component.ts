import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TableModule],
  template: `
    <div class="dashboard-grid" *ngIf="metrics">
      <div class="col-12 md:col-3">
        <p-card header="Total de Feedbacks" class="status-card">
          <div class="text-3xl font-bold">{{metrics.totalFeedbacks}}</div>
        </p-card>
      </div>
      <div class="col-12 md:col-3">
        <p-card header="Média Geral" class="status-card">
          <div class="text-3xl font-bold text-primary">{{metrics.averageScore | number:'1.1-1'}}</div>
        </p-card>
      </div>
      <div class="col-12 md:col-3">
        <p-card header="Score de Qualidade" class="status-card">
          <div class="text-3xl font-bold text-success">{{metrics.qualityScore}}%</div>
        </p-card>
      </div>
      <div class="col-12 md:col-3">
        <p-card header="Principais Temas" class="status-card">
          <div class="text-lg">{{metrics.topIssues.join(', ')}}</div>
        </p-card>
      </div>

      <div class="col-12 md:col-7 mt-4">
        <p-card header="Distribuição de Sentimento">
          <p-chart type="doughnut" [data]="chartData" [options]="chartOptions"></p-chart>
        </p-card>
      </div>

      <div class="col-12 md:col-5 mt-4">
        <p-card header="Alertas de Risco (Evasão)">
          <p-table [value]="metrics.dropoutRisk" [rows]="5">
            <ng-template pTemplate="header">
              <tr>
                <th>Estudante</th>
                <th>Risco</th>
              </tr>
            </ng-template>
            <ng-template pTemplate="body" let-risk>
              <tr>
                <td>{{risk.studentName}}</td>
                <td>
                  <span [class]="risk.dropoutProbability > 0.7 ? 'text-danger font-bold' : 'text-warn'">
                    {{risk.dropoutProbability | percent}}
                  </span>
                </td>
              </tr>
            </ng-template>
          </p-table>
        </p-card>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .status-card {
      text-align: center;
    }
    .text-primary { color: #007bff; }
    .text-success { color: #28a745; }
    .text-danger { color: #dc3545; }
    .text-warn { color: #ffc107; }
  `]
})
export class DashboardOverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  chartData: any;
  chartOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(m => {
      this.metrics = m;
      this.initChart();
    });
  }

  initChart() {
    if (!this.metrics) return;

    this.chartData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [
            this.metrics.sentimentDistribution.positive,
            this.metrics.sentimentDistribution.neutral,
            this.metrics.sentimentDistribution.negative
          ],
          backgroundColor: ['#4caf50', '#2196f3', '#f44336'],
          hoverBackgroundColor: ['#66bb6a', '#42a5f5', '#ef5350']
        }
      ]
    };

    this.chartOptions = {
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    };
  }
}
