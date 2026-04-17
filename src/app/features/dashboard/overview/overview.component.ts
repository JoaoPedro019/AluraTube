import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TagModule, ProgressBarModule],
  template: `
    <div class="grid" *ngIf="metrics">
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Total Feedbacks" subTitle="Últimos 30 dias">
          <div class="text-4xl font-bold text-primary">{{metrics.totalFeedbacks}}</div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Média de Score" subTitle="Escala 1-5">
          <div class="text-4xl font-bold text-orange-500">{{metrics.averageScore}}</div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Qualidade Geral" subTitle="Score CIEE">
          <div class="text-4xl font-bold text-green-500">{{metrics.qualityScore}}%</div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Alertas de Risco" subTitle="Estudantes em risco">
          <div class="text-4xl font-bold text-red-500">{{metrics.dropoutRisk.length}}</div>
        </p-card>
      </div>

      <div class="col-12 lg:col-8">
        <p-card title="Distribuição de Sentimento">
          <p-chart type="bar" [data]="chartData" [options]="chartOptions"></p-chart>
        </p-card>
      </div>

      <div class="col-12 lg:col-4">
        <p-card title="Estudantes em Risco">
          <div *ngFor="let student of metrics.dropoutRisk" class="mb-3 p-3 border-round bg-surface-ground">
            <div class="flex justify-content-between align-items-center mb-2">
              <span class="font-bold">{{student.studentName}}</span>
              <p-tag [severity]="student.dropoutProbability > 0.6 ? 'danger' : 'warn'" [value]="(student.dropoutProbability * 100) + '%'"></p-tag>
            </div>
            <p-progressBar [value]="student.dropoutProbability * 100" [showValue]="false"></p-progressBar>
            <div class="mt-2 text-sm text-600">
              <span *ngFor="let factor of student.riskFactors; last as isLast" class="mr-1">
                {{factor}}{{!isLast ? ',' : ''}}
              </span>
            </div>
          </div>
        </p-card>
      </div>
    </div>
  `,
  styles: [`
    :host ::ng-deep .p-card {
      height: 100%;
    }
  `]
})
export class DashboardOverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  chartData: any;
  chartOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.initChart();
    });
  }

  initChart() {
    this.chartData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          label: 'Sentimentos',
          data: [
            this.metrics?.sentimentDistribution.positive,
            this.metrics?.sentimentDistribution.neutral,
            this.metrics?.sentimentDistribution.negative
          ],
          backgroundColor: ['#4caf50', '#ff9800', '#f44336']
        }
      ]
    };

    this.chartOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      }
    };
  }
}
