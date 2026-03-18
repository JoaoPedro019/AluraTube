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
    <div class="p-4">
      <h2 class="mb-4">Dashboard de Feedback</h2>

      <div class="grid mb-4">
        <div class="col-12 md:col-3">
          <p-card header="Total Feedbacks" styleClass="h-full text-center">
            <div class="text-4xl font-bold">{{ metrics?.totalFeedbacks }}</div>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Média Score" styleClass="h-full text-center">
            <app-score-gauge [score]="(metrics?.averageScore || 0) * 20" label=""></app-score-gauge>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Qualidade Geral" styleClass="h-full text-center">
            <div class="text-4xl font-bold text-primary">{{ metrics?.qualityScore }}%</div>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Alertas de Risco" styleClass="h-full text-center">
            <div class="text-4xl font-bold text-red-500">{{ metrics?.dropoutRisk?.length }}</div>
          </p-card>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 md:col-6">
          <p-card header="Distribuição de Sentimento">
            <p-chart type="pie" [data]="sentimentData" [options]="chartOptions"></p-chart>
          </p-card>
        </div>
        <div class="col-12 md:col-6">
          <p-card header="Estudantes em Risco">
            <ul class="list-none p-0">
              <li *ngFor="let student of metrics?.dropoutRisk" class="border-bottom-1 surface-border py-2 flex justify-content-between align-items-center">
                <span>{{ student.studentName }}</span>
                <span class="text-red-500 font-bold">{{ student.dropoutProbability * 100 }}%</span>
              </li>
            </ul>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class OverviewComponent implements OnInit {
  metrics: DashboardMetrics | null = null;
  sentimentData: any;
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
    this.sentimentData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [metrics.sentimentDistribution.positive, metrics.sentimentDistribution.neutral, metrics.sentimentDistribution.negative],
          backgroundColor: ['#4caf50', '#2196f3', '#f44336'],
          hoverBackgroundColor: ['#81c784', '#64b5f6', '#e57373']
        }
      ]
    };
  }
}
