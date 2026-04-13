import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { ProgressBarModule } from 'primeng/progressbar';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TableModule, ProgressBarModule],
  template: `
    <div *ngIf="metrics" class="grid">
        <div class="col-12">
            <h2 class="mb-4">Dashboard de Feedback & Sentimento</h2>
        </div>

        <!-- Quick Stats -->
        <div class="col-12 md:col-6 lg:col-3">
            <p-card>
                <div class="flex justify-content-between mb-3">
                    <div>
                        <span class="block text-500 font-medium mb-3">Total Feedbacks</span>
                        <div class="text-900 font-medium text-xl">{{ metrics.totalFeedbacks }}</div>
                    </div>
                    <div class="flex align-items-center justify-content-center bg-blue-100 border-round" style="width:2.5rem;height:2.5rem">
                        <i class="pi pi-comments text-blue-500 text-xl"></i>
                    </div>
                </div>
                <span class="text-green-500 font-medium">+12% </span>
                <span class="text-500">desde o último mês</span>
            </p-card>
        </div>

        <div class="col-12 md:col-6 lg:col-3">
            <p-card>
                <div class="flex justify-content-between mb-3">
                    <div>
                        <span class="block text-500 font-medium mb-3">Média de Score</span>
                        <div class="text-900 font-medium text-xl">{{ metrics.averageScore }}/5.0</div>
                    </div>
                    <div class="flex align-items-center justify-content-center bg-orange-100 border-round" style="width:2.5rem;height:2.5rem">
                        <i class="pi pi-star text-orange-500 text-xl"></i>
                    </div>
                </div>
                <span class="text-green-500 font-medium">Estável </span>
            </p-card>
        </div>

        <div class="col-12 md:col-6 lg:col-3">
            <p-card>
                <div class="flex justify-content-between mb-3">
                    <div>
                        <span class="block text-500 font-medium mb-3">Quality Score</span>
                        <div class="text-900 font-medium text-xl">{{ metrics.qualityScore }}%</div>
                    </div>
                    <div class="flex align-items-center justify-content-center bg-cyan-100 border-round" style="width:2.5rem;height:2.5rem">
                        <i class="pi pi-check-circle text-cyan-500 text-xl"></i>
                    </div>
                </div>
                <span class="text-red-500 font-medium">-2% </span>
            </p-card>
        </div>

        <!-- Charts -->
        <div class="col-12 lg:col-6 mt-4">
            <p-card header="Distribuição de Sentimento">
                <p-chart type="doughnut" [data]="chartData" [options]="chartOptions"></p-chart>
            </p-card>
        </div>

        <!-- Risk Table -->
        <div class="col-12 lg:col-6 mt-4">
            <p-card header="Alertas Preditivos: Risco de Evasão">
                <p-table [value]="metrics.dropoutRisk" responsiveLayout="scroll">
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
                                    <p-progressBar [value]="risk.dropoutProbability * 100" [showValue]="false" class="flex-1" [color]="risk.dropoutProbability > 0.7 ? '#EF4444' : '#EAB308'"></p-progressBar>
                                    <span class="font-bold">{{ risk.dropoutProbability | percent }}</span>
                                </div>
                            </td>
                            <td>
                                <div class="flex flex-wrap gap-1">
                                    <span *ngFor="let f of risk.riskFactors" class="text-xs bg-gray-100 px-2 py-1 border-round">{{ f }}</span>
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
export class DashboardOverviewComponent implements OnInit {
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

  initChart(metrics: DashboardMetrics) {
    this.chartData = {
      labels: ['Positivo', 'Negativo', 'Neutro'],
      datasets: [
        {
          data: [
            metrics.sentimentDistribution.positive,
            metrics.sentimentDistribution.negative,
            metrics.sentimentDistribution.neutral
          ],
          backgroundColor: ['#22C55E', '#EF4444', '#64748B'],
          hoverBackgroundColor: ['#16A34A', '#DC2626', '#475569']
        }
      ]
    };

    this.chartOptions = {
        plugins: {
            legend: {
                position: 'bottom'
            }
        },
        cutout: '60%'
    };
  }
}
