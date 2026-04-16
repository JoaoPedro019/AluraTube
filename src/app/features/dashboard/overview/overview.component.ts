import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, ScoreGaugeComponent],
  template: `
    <div *ngIf="metrics" class="p-4">
      <h2 class="mb-4">Dashboard Preditivo</h2>

      <div class="grid mb-4">
        <div class="col-12 md:col-3">
          <p-card header="Total de Feedbacks" class="h-full text-center">
            <span class="text-4xl font-bold text-primary">{{ metrics.totalFeedbacks }}</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Média de Score" class="h-full text-center">
            <span class="text-4xl font-bold text-green-500">{{ metrics.averageScore }}</span>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Qualidade da Empresa" class="h-full">
            <app-score-gauge [score]="metrics.qualityScore" label="Quality"></app-score-gauge>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Principais Problemas" class="h-full">
            <ul class="list-none p-0 m-0">
               <li *ngFor="let issue of metrics.topIssues" class="mb-1">
                 <i class="pi pi-exclamation-triangle text-orange-500 mr-2"></i> {{ issue }}
               </li>
            </ul>
          </p-card>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 md:col-6">
          <p-card header="Distribuição de Sentimento">
            <p-chart type="doughnut" [data]="sentimentChartData" [options]="chartOptions"></p-chart>
          </p-card>
        </div>
        <div class="col-12 md:col-6">
          <p-card header="Risco de Evasão (Preditivo)">
            <div *ngFor="let risk of metrics.dropoutRisk" class="mb-3 p-3 border-round surface-100 border-left-3 border-red-500">
               <div class="flex justify-content-between align-items-center mb-2">
                 <span class="font-bold">{{ risk.studentName }}</span>
                 <span class="text-red-500 font-bold">{{ risk.dropoutProbability * 100 }}% de risco</span>
               </div>
               <div class="text-xs text-600">Fatores: {{ risk.riskFactors.join(', ') }}</div>
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class OverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  sentimentChartData: any;
  chartOptions = {
    plugins: {
        legend: {
            position: 'bottom'
        }
    }
  };

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.initChart(data);
    });
  }

  initChart(metrics: DashboardMetrics) {
    this.sentimentChartData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [
            metrics.sentimentDistribution.positive,
            metrics.sentimentDistribution.neutral,
            metrics.sentimentDistribution.negative
          ],
          backgroundColor: ['#22C55E', '#3B82F6', '#EF4444']
        }
      ]
    };
  }
}
