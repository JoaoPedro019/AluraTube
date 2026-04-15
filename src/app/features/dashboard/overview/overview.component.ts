import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TableModule, ProgressBarModule, TagModule],
  template: `
    <div class="grid">
      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Total Feedbacks</span>
              <div class="text-900 font-medium text-xl">{{ metrics?.totalFeedbacks }}</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-blue-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-comments text-blue-500 text-xl"></i>
            </div>
          </div>
          <span class="text-green-500 font-medium">24 novos </span>
          <span class="text-500">desde a última semana</span>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Média de Score</span>
              <div class="text-900 font-medium text-xl">{{ metrics?.averageScore }} / 5</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-orange-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-star text-orange-500 text-xl"></i>
            </div>
          </div>
          <span class="text-green-500 font-medium">+0.5 </span>
          <span class="text-500">melhora constante</span>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Índice de Qualidade</span>
              <div class="text-900 font-medium text-xl">{{ metrics?.qualityScore }}%</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-cyan-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-check-circle text-cyan-500 text-xl"></i>
            </div>
          </div>
          <span class="text-green-500 font-medium">Excelente </span>
          <span class="text-500">padrão CIEE</span>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Estudantes em Risco</span>
              <div class="text-900 font-medium text-xl">{{ metrics?.dropoutRisk?.length }}</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-purple-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-exclamation-triangle text-purple-500 text-xl"></i>
            </div>
          </div>
          <span class="text-pink-500 font-medium">Requer atenção </span>
          <span class="text-500">imediata</span>
        </p-card>
      </div>

      <div class="col-12 lg:col-6">
        <p-card title="Distribuição de Sentimento">
          <p-chart type="doughnut" [data]="sentimentData" [options]="chartOptions"></p-chart>
        </p-card>
      </div>

      <div class="col-12 lg:col-6">
        <p-card title="Alertas Preditivos (Risco de Evasão)">
          <p-table [value]="metrics?.dropoutRisk || []" responsiveLayout="scroll">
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
                    <p-progressBar [value]="risk.dropoutProbability * 100" [showValue]="false" class="flex-1"></p-progressBar>
                    <span>{{ risk.dropoutProbability * 100 }}%</span>
                  </div>
                </td>
                <td>
                  <div class="flex flex-wrap gap-1">
                    <p-tag *ngFor="let factor of risk.riskFactors" [value]="factor" severity="warn"></p-tag>
                  </div>
                </td>
              </tr>
            </ng-template>
          </p-table>
        </p-card>
      </div>
    </div>
  `
})
export class OverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  sentimentData: any;
  chartOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.initCharts();
    });
  }

  initCharts() {
    if (!this.metrics) return;

    this.sentimentData = {
      labels: ['Positivo', 'Negativo', 'Neutro'],
      datasets: [
        {
          data: [
            this.metrics.sentimentDistribution.positive,
            this.metrics.sentimentDistribution.negative,
            this.metrics.sentimentDistribution.neutral
          ],
          backgroundColor: ['#4ade80', '#f87171', '#60a5fa'],
          hoverBackgroundColor: ['#22c55e', '#ef4444', '#3b82f6']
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
