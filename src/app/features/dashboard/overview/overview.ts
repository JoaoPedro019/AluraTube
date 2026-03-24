import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TableModule],
  template: `
    <div class="grid">
      <div class="col-12 md:col-6 lg:col-3">
        <p-card header="Total Feedbacks" styleClass="h-full">
          <div class="text-3xl font-bold">{{ metrics?.totalFeedbacks }}</div>
          <div class="text-sm text-green-500"><i class="pi pi-arrow-up"></i> +12% vs last month</div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card header="Média de Score" styleClass="h-full">
          <div class="text-3xl font-bold">{{ metrics?.averageScore }}/5</div>
          <div class="text-sm text-blue-500">Qualidade Alta</div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card header="Score de Qualidade" styleClass="h-full">
          <div class="text-3xl font-bold text-primary">{{ metrics?.qualityScore }}%</div>
          <div class="text-sm">Métrica consolidada</div>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card header="Sentiment Distribution" styleClass="h-full">
          <div class="flex justify-content-center">
            <p-chart type="pie" [data]="pieData" [options]="pieOptions" height="150px"></p-chart>
          </div>
        </p-card>
      </div>

      <div class="col-12 lg:col-8">
        <p-card header="Estudantes em Risco">
          <p-table [value]="metrics?.dropoutRisk || []" responsiveLayout="scroll">
            <ng-template pTemplate="header">
              <tr>
                <th>Nome</th>
                <th>Probabilidade de Dropout</th>
                <th>Fatores de Risco</th>
              </tr>
            </ng-template>
            <ng-template pTemplate="body" let-risk>
              <tr>
                <td>{{ risk.studentName }}</td>
                <td>
                  <span [ngClass]="risk.dropoutProbability > 0.7 ? 'text-red-500' : 'text-orange-500'">
                    {{ risk.dropoutProbability * 100 }}%
                  </span>
                </td>
                <td>
                    <span *ngFor="let f of risk.riskFactors" class="mr-1 surface-ground border-round px-1 text-xs">{{ f }}</span>
                </td>
              </tr>
            </ng-template>
          </p-table>
        </p-card>
      </div>

      <div class="col-12 lg:col-4">
        <p-card header="Principais Problemas">
          <ul class="list-none p-0 m-0">
            <li *ngFor="let issue of metrics?.topIssues" class="mb-2 p-2 border-round surface-hover">
                <i class="pi pi-exclamation-triangle text-orange-500 mr-2"></i> {{ issue }}
            </li>
          </ul>
        </p-card>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class DashboardOverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  pieData: any;
  pieOptions: any = {
      responsive: true,
      plugins: {
          legend: { position: 'bottom' }
      }
  };

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getDashboardMetrics().subscribe(m => {
      this.metrics = m;
      this.pieData = {
        labels: ['Positivo', 'Negativo', 'Neutro'],
        datasets: [
          {
            data: [m.sentimentDistribution.positive, m.sentimentDistribution.negative, m.sentimentDistribution.neutral],
            backgroundColor: ['#4ade80', '#f87171', '#94a3b8']
          }
        ]
      };
    });
  }
}
