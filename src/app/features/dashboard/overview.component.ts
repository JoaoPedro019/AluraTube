import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../core/services/dashboard.service';
import { DashboardMetrics } from '../../core/models/dashboard.model';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TableModule, ProgressBarModule],
  template: `
    <div class="p-card shadow-2 p-4" *ngIf="metrics">
      <h2 class="mb-4">Dashboard Preditivo</h2>
      <div class="grid mb-4">
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-3 surface-card border-round shadow-1">
             <div class="text-500 font-medium mb-3">Total Feedbacks</div>
             <div class="text-900 font-bold text-3xl">{{ metrics.totalFeedbacks }}</div>
          </div>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-3 surface-card border-round shadow-1">
             <div class="text-500 font-medium mb-3">Média de Score</div>
             <div class="text-900 font-bold text-3xl">{{ metrics.averageScore }}/5</div>
          </div>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-3 surface-card border-round shadow-1">
             <div class="text-500 font-medium mb-3">Qualidade Global</div>
             <div class="text-900 font-bold text-3xl text-green-500">{{ metrics.qualityScore }}%</div>
          </div>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-3 surface-card border-round shadow-1">
             <div class="text-500 font-medium mb-3">Distribuição de Sentimento</div>
             <div class="text-900 font-bold text-xl">Pos: {{ metrics.sentimentDistribution.positive }}%</div>
          </div>
        </div>
      </div>
      <div class="grid mb-4">
        <div class="col-12 md:col-6">
          <p-card header="Estudantes em Risco de Evasão">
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
                  <td>{{ risk.studentName }}</td>
                  <td>
                    <div class="flex align-items-center gap-2">
                       <p-progressBar [value]="risk.dropoutProbability * 100" [showValue]="false" class="flex-1" [style]="{ height: '6px' }"></p-progressBar>
                       <span class="font-bold text-sm">{{ risk.dropoutProbability * 100 }}%</span>
                    </div>
                  </td>
                  <td><ul class="m-0 p-0 pl-3"><li *ngFor="let f of risk.riskFactors" class="text-xs">{{ f }}</li></ul></td>
                </tr>
              </ng-template>
            </p-table>
          </p-card>
        </div>
        <div class="col-12 md:col-6">
           <p-card header="Distribuição de Sentimento (Chart)">
             <p-chart type="pie" [data]="chartData" [options]="chartOptions"></p-chart>
           </p-card>
        </div>
      </div>
    </div>
  `
})
export class OverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  chartData: any;
  chartOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe((data: DashboardMetrics) => {
      this.metrics = data;
      this.initChart(data);
    });
  }

  initChart(metrics: DashboardMetrics) {
    this.chartData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [metrics.sentimentDistribution.positive, metrics.sentimentDistribution.neutral, metrics.sentimentDistribution.negative],
          backgroundColor: ['#4ade80', '#60a5fa', '#f87171']
        }
      ]
    };
    this.chartOptions = {
      plugins: {
        legend: { position: 'bottom' }
      }
    };
  }
}
