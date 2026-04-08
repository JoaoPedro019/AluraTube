import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { Card } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ProgressBar } from 'primeng/progressbar';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, Card, TableModule, ProgressBar, ChartModule],
  template: `
    <div class="grid">
      <div class="col-12">
        <h1 class="text-3xl font-bold mb-4">Dashboard Preditivo</h1>
      </div>

      <!-- Stats Cards -->
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Total Feedbacks" styleClass="h-full">
          <div class="flex justify-content-between">
            <span class="text-4xl font-bold text-primary">{{ metrics?.totalFeedbacks }}</span>
            <i class="pi pi-comments text-4xl text-blue-500 opacity-50"></i>
          </div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Média de Score" styleClass="h-full">
          <div class="flex justify-content-between">
            <span class="text-4xl font-bold text-primary">{{ metrics?.averageScore }}</span>
            <i class="pi pi-star-fill text-4xl text-yellow-500 opacity-50"></i>
          </div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Qualidade (Empresa)" styleClass="h-full">
          <div class="flex justify-content-between">
            <span class="text-4xl font-bold text-primary">{{ metrics?.qualityScore }}%</span>
            <i class="pi pi-building text-4xl text-green-500 opacity-50"></i>
          </div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card title="Sentimento Positivo" styleClass="h-full">
          <div class="flex justify-content-between">
            <span class="text-4xl font-bold text-primary">68%</span>
            <i class="pi pi-thumbs-up-fill text-4xl text-orange-500 opacity-50"></i>
          </div>
        </p-card>
      </div>

      <!-- Charts Section -->
      <div class="col-12 lg:col-7">
        <p-card title="Distribuição de Sentimentos">
          <p-chart type="pie" [data]="chartData" [options]="chartOptions"></p-chart>
        </p-card>
      </div>

      <div class="col-12 lg:col-5">
        <p-card title="Principais Problemas Identificados">
          <ul class="list-none p-0 m-0">
            <li *ngFor="let issue of metrics?.topIssues" class="flex align-items-center p-3 border-bottom-1 border-surface-200">
              <i class="pi pi-exclamation-triangle text-orange-500 mr-3 text-xl"></i>
              <span class="text-700 font-medium">{{ issue }}</span>
            </li>
          </ul>
        </p-card>
      </div>

      <!-- Risk Table -->
      <div class="col-12">
        <p-card title="Alerta Preditivo: Risco de Evasão (Estudantes)">
          <p-table [value]="metrics?.dropoutRisk || []" responsiveLayout="scroll">
            <ng-template pTemplate="header">
              <tr>
                <th>Estudante</th>
                <th>Probabilidade de Evasão</th>
                <th>Fatores de Risco</th>
                <th>Ação</th>
              </tr>
            </ng-template>
            <ng-template pTemplate="body" let-risk>
              <tr>
                <td>{{ risk.studentName }}</td>
                <td>
                  <div class="flex align-items-center">
                    <p-progressbar [value]="risk.dropoutProbability * 100" [showValue]="true" class="w-10rem mr-2"
                                  [color]="risk.dropoutProbability > 0.8 ? '#f44336' : '#ff9800'"></p-progressbar>
                  </div>
                </td>
                <td>
                  <div class="flex flex-wrap gap-1">
                    <span *ngFor="let factor of risk.riskFactors" class="p-tag p-tag-warning">{{ factor }}</span>
                  </div>
                </td>
                <td>
                  <button class="p-button p-button-outlined p-button-sm">Agendar Mentoria</button>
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
  chartData: any;
  chartOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.initChart(data);
    });
  }

  initChart(data: DashboardMetrics) {
    this.chartData = {
      labels: ['Positivo', 'Negativo', 'Neutro'],
      datasets: [
        {
          data: [data.sentimentDistribution.positive, data.sentimentDistribution.negative, data.sentimentDistribution.neutral],
          backgroundColor: ['#4caf50', '#f44336', '#9e9e9e'],
          hoverBackgroundColor: ['#66bb6a', '#ef5350', '#bdbdbd']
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
