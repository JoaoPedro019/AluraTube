import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { DashboardService } from '../../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard-charts',
  standalone: true,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="grid mt-4">
      <div class="col-12 lg:col-6">
        <div class="surface-card shadow-2 p-4 border-round h-full">
          <div class="text-900 font-medium text-xl mb-3">Distribuição de Sentimento</div>
          <p-chart type="pie" [data]="pieData" [options]="pieOptions"></p-chart>
        </div>
      </div>
      <div class="col-12 lg:col-6">
        <div class="surface-card shadow-2 p-4 border-round h-full">
          <div class="text-900 font-medium text-xl mb-3">Volume de Feedbacks (Últimos 6 meses)</div>
          <p-chart type="bar" [data]="barData" [options]="barOptions"></p-chart>
        </div>
      </div>
    </div>
  `
})
export class DashboardChartsComponent implements OnInit {
  pieData: any;
  pieOptions: any;
  barData: any;
  barOptions: any;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(metrics => {
      this.initPieChart(metrics);
      this.initBarChart();
    });
  }

  initPieChart(metrics: any) {
    this.pieData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [metrics.sentimentDistribution.positive, metrics.sentimentDistribution.neutral, metrics.sentimentDistribution.negative],
          backgroundColor: ['#4ade80', '#94a3b8', '#f87171'],
          hoverBackgroundColor: ['#22c55e', '#64748b', '#ef4444']
        }
      ]
    };

    this.pieOptions = {
      plugins: {
        legend: {
          position: 'bottom'
        }
      }
    };
  }

  initBarChart() {
    this.barData = {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
      datasets: [
        {
          label: 'Feedbacks',
          backgroundColor: '#3b82f6',
          data: [65, 59, 80, 81, 56, 154]
        }
      ]
    };

    this.barOptions = {
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    };
  }
}
