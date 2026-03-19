import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/all.models';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TableModule, TagModule],
  template: `
    <div class="dashboard-overview flex flex-column h-full">
      <h1 class="m-0 text-2xl mb-4">Dashboard de Feedback CIEE</h1>

      <div class="grid mb-4" *ngIf="metrics">
        <div class="col-12 md:col-3">
          <p-card class="surface-card shadow-1">
            <div class="flex justify-content-between align-items-center mb-3">
              <span class="text-500 font-medium">Total de Feedbacks</span>
              <i class="pi pi-comments text-blue-500 text-xl border-circle p-2 surface-100"></i>
            </div>
            <span class="text-3xl font-bold text-900">{{metrics.totalFeedbacks}}</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card class="surface-card shadow-1">
            <div class="flex justify-content-between align-items-center mb-3">
              <span class="text-500 font-medium">Score Médio</span>
              <i class="pi pi-star text-yellow-500 text-xl border-circle p-2 surface-100"></i>
            </div>
            <span class="text-3xl font-bold text-900">{{metrics.averageScore}}</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card class="surface-card shadow-1">
            <div class="flex justify-content-between align-items-center mb-3">
              <span class="text-500 font-medium">Score de Qualidade</span>
              <i class="pi pi-check-circle text-green-500 text-xl border-circle p-2 surface-100"></i>
            </div>
            <span class="text-3xl font-bold text-900">{{metrics.qualityScore}}%</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card class="surface-card shadow-1">
            <div class="flex justify-content-between align-items-center mb-3">
              <span class="text-500 font-medium">Alertas de Risco</span>
              <i class="pi pi-exclamation-triangle text-red-500 text-xl border-circle p-2 surface-100"></i>
            </div>
            <span class="text-3xl font-bold text-900">{{metrics.dropoutRisk.length}}</span>
          </p-card>
        </div>
      </div>

      <div class="grid mb-4" *ngIf="metrics">
        <div class="col-12 md:col-7">
          <p-card header="Risco de Evasão (Predição IA)">
             <p-table [value]="metrics.dropoutRisk" responsiveLayout="scroll">
               <ng-template pTemplate="header">
                  <tr>
                    <th>Estudante</th>
                    <th>Probabilidade</th>
                    <th>Fatores de Risco</th>
                  </tr>
               </ng-template>
               <ng-template pTemplate="body" let-risk>
                  <tr>
                    <td>{{risk.studentName}}</td>
                    <td>
                      <p-tag [value]="(risk.dropoutProbability * 100) + '%'" [severity]="risk.dropoutProbability > 0.6 ? 'danger' : 'warn'"></p-tag>
                    </td>
                    <td>
                      <div class="flex flex-wrap gap-1">
                         <p-tag *ngFor="let factor of risk.riskFactors" [value]="factor" severity="secondary"></p-tag>
                      </div>
                    </td>
                  </tr>
               </ng-template>
             </p-table>
          </p-card>
        </div>
        <div class="col-12 md:col-5">
           <p-card header="Distribuição de Sentimento">
              <p-chart type="doughnut" [data]="chartData" [options]="chartOptions"></p-chart>
           </p-card>
        </div>
      </div>
    </div>
  `
})
export class DashboardOverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  chartData: any;
  chartOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.initCharts(data);
    });
  }

  initCharts(metrics: DashboardMetrics) {
    this.chartData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [
            metrics.sentimentDistribution.positive,
            metrics.sentimentDistribution.neutral,
            metrics.sentimentDistribution.negative
          ],
          backgroundColor: ['#22c55e', '#3b82f6', '#ef4444'],
          hoverBackgroundColor: ['#16a34a', '#2563eb', '#dc2626']
        }
      ]
    };

    this.chartOptions = {
        cutout: '60%',
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    };
  }
}
