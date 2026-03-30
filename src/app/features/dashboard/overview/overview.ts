import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TagModule],
  template: `
    <div class="grid" *ngIf="metrics">
      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex flex-column">
            <span class="text-500 font-medium mb-3">Total de Feedbacks</span>
            <div class="flex align-items-center justify-content-between">
              <span class="text-900 font-bold text-3xl">{{metrics.totalFeedbacks}}</span>
              <div class="bg-blue-100 border-circle flex align-items-center justify-content-center p-2">
                <i class="pi pi-comments text-blue-500 text-xl"></i>
              </div>
            </div>
          </div>
        </p-card>
      </div>

      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex flex-column">
            <span class="text-500 font-medium mb-3">Média de Score</span>
            <div class="flex align-items-center justify-content-between">
              <span class="text-900 font-bold text-3xl">{{metrics.averageScore}}</span>
              <div class="bg-orange-100 border-circle flex align-items-center justify-content-center p-2">
                <i class="pi pi-star text-orange-500 text-xl"></i>
              </div>
            </div>
          </div>
        </p-card>
      </div>

      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex flex-column">
            <span class="text-500 font-medium mb-3">Qualidade Geral</span>
            <div class="flex align-items-center justify-content-between">
              <span class="text-900 font-bold text-3xl">{{metrics.qualityScore}}%</span>
              <div class="bg-green-100 border-circle flex align-items-center justify-content-center p-2">
                <i class="pi pi-check-circle text-green-500 text-xl"></i>
              </div>
            </div>
          </div>
        </p-card>
      </div>

      <div class="col-12 md:col-6 lg:col-3">
        <p-card>
          <div class="flex flex-column">
            <span class="text-500 font-medium mb-3">Estudantes em Risco</span>
            <div class="flex align-items-center justify-content-between">
              <span class="text-900 font-bold text-3xl">{{metrics.dropoutRisk.length}}</span>
              <div class="bg-red-100 border-circle flex align-items-center justify-content-center p-2">
                <i class="pi pi-users text-red-500 text-xl"></i>
              </div>
            </div>
          </div>
        </p-card>
      </div>

      <div class="col-12 lg:col-6">
        <p-card header="Distribuição de Sentimento">
          <p-chart type="pie" [data]="sentimentData"></p-chart>
        </p-card>
      </div>

      <div class="col-12 lg:col-6">
        <p-card header="Estudantes em Risco de Desistência">
          <ul class="list-none p-0">
            <li *ngFor="let risk of metrics.dropoutRisk" class="p-3 border-bottom-1 surface-border flex justify-content-between align-items-center">
              <div class="flex flex-column">
                <span class="font-bold text-900">{{risk.studentName}}</span>
                <span class="text-sm text-600">{{risk.riskFactors.join(', ')}}</span>
              </div>
              <p-tag [severity]="risk.dropoutProbability > 0.7 ? 'danger' : 'warn'" [value]="(risk.dropoutProbability * 100) + '%'"></p-tag>
            </li>
          </ul>
        </p-card>
      </div>
    </div>
  `
})
export class DashboardOverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  sentimentData: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.initChart(data);
    });
  }

  initChart(data: DashboardMetrics) {
    this.sentimentData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [data.sentimentDistribution.positive, data.sentimentDistribution.neutral, data.sentimentDistribution.negative],
          backgroundColor: ['#22c55e', '#3b82f6', '#ef4444'],
          hoverBackgroundColor: ['#16a34a', '#2563eb', '#dc2626']
        }
      ]
    };
  }
}
