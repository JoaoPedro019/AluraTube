import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { WebSocketService } from '../../../core/services/websocket.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { MessageModule } from 'primeng/message';
import { DividerModule } from 'primeng/divider';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule, TableModule, TagModule, ButtonModule, ChipModule, MessageModule, DividerModule],
  template: `
    <div *ngIf="metrics" class="p-4 flex flex-column gap-5">
      <div>
        <h2 class="text-3xl font-bold text-gray-900 m-0">Dashboard Preditivo de Retenção</h2>
        <p class="text-secondary m-0">Insights consolidados via IA a partir dos feedbacks coletados</p>
      </div>

      <!-- Quick Metrics -->
      <div class="grid">
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-4 bg-white border-round-xl border-left-4 border-blue-600 shadow-2 flex flex-column gap-2">
            <span class="text-xs font-bold text-gray-500 uppercase">Total Feedbacks</span>
            <div class="flex justify-content-between align-items-end">
              <span class="text-3xl font-bold text-blue-900">{{ metrics.totalFeedbacks }}</span>
              <span class="text-xs text-green-600 font-bold flex align-items-center gap-1"><i class="pi pi-arrow-up"></i> +12%</span>
            </div>
          </div>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-4 bg-white border-round-xl border-left-4 border-orange-500 shadow-2 flex flex-column gap-2">
            <span class="text-xs font-bold text-gray-500 uppercase">Média de Score</span>
            <div class="flex justify-content-between align-items-end">
              <span class="text-3xl font-bold text-orange-900">{{ metrics.averageScore | number:'1.1-1' }}</span>
              <span class="text-xs text-gray-400 font-bold">de 5.0</span>
            </div>
          </div>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-4 bg-white border-round-xl border-left-4 border-green-500 shadow-2 flex flex-column gap-2">
            <span class="text-xs font-bold text-gray-500 uppercase">Score de Qualidade</span>
            <div class="flex justify-content-between align-items-end">
              <span class="text-3xl font-bold text-green-900">{{ metrics.qualityScore }}%</span>
              <span class="text-xs text-green-600 font-bold flex align-items-center gap-1"><i class="pi pi-check"></i> Meta ok</span>
            </div>
          </div>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <div class="p-4 bg-white border-round-xl border-left-4 border-red-500 shadow-2 flex flex-column gap-2">
            <span class="text-xs font-bold text-gray-500 uppercase">Riscos Críticos</span>
            <div class="flex justify-content-between align-items-end">
              <span class="text-3xl font-bold text-red-900">{{ metrics.dropoutRisk.length }}</span>
              <span class="text-xs text-red-600 font-bold">Estudantes</span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 lg:col-4">
          <p-card header="Distribuição de Sentimento">
            <p-chart type="doughnut" [data]="sentimentChartData" [options]="sentimentChartOptions" height="300px"></p-chart>
            <div class="flex flex-column gap-3 mt-4">
                <div class="flex justify-content-between align-items-center">
                    <span class="text-sm font-bold text-green-700">Positivo</span>
                    <span class="text-sm">{{ metrics.sentimentDistribution.positive }}</span>
                </div>
                <div class="flex justify-content-between align-items-center">
                    <span class="text-sm font-bold text-gray-500">Neutro</span>
                    <span class="text-sm">{{ metrics.sentimentDistribution.neutral }}</span>
                </div>
                <div class="flex justify-content-between align-items-center">
                    <span class="text-sm font-bold text-red-700">Negativo</span>
                    <span class="text-sm">{{ metrics.sentimentDistribution.negative }}</span>
                </div>
            </div>
          </p-card>
        </div>

        <div class="col-12 lg:col-8">
            <p-card header="Alerta Preditivo: Risco de Evasão">
                <p-message severity="warn" text="A IA identificou estudantes com probabilidade de evasão baseada no sentimento dos feedbacks." styleClass="w-full mb-4"></p-message>

                <p-table [value]="metrics.dropoutRisk" styleClass="p-datatable-sm">
                    <ng-template pTemplate="header">
                        <tr>
                            <th>Estudante</th>
                            <th>Risco</th>
                            <th>Fatores de Risco</th>
                            <th>Ação</th>
                        </tr>
                    </ng-template>
                    <ng-template pTemplate="body" let-risk>
                        <tr>
                            <td><span class="font-bold">{{ risk.studentName }}</span></td>
                            <td>
                                <p-tag [severity]="getRiskSeverity(risk.dropoutProbability)" [value]="(risk.dropoutProbability * 100) + '%'"></p-tag>
                            </td>
                            <td>
                                <div class="flex flex-column gap-1">
                                    <span *ngFor="let factor of risk.riskFactors" class="text-xs text-secondary">• {{ factor }}</span>
                                </div>
                            </td>
                            <td>
                                <p-button icon="pi pi-eye" size="small" severity="secondary" [rounded]="true" [text]="true"></p-button>
                            </td>
                        </tr>
                    </ng-template>
                </p-table>

                <p-divider></p-divider>

                <h4 class="font-bold text-gray-700 m-0 mb-3">Top Assuntos (Tags IA)</h4>
                <div class="flex flex-wrap gap-2">
                    <p-chip *ngFor="let issue of metrics.topIssues" [label]="issue" icon="pi pi-tag" styleClass="text-xs bg-blue-50 text-blue-900 font-bold border-none"></p-chip>
                </div>
            </p-card>
        </div>
      </div>
    </div>
  `
})
export class OverviewComponent implements OnInit, OnDestroy {
  metrics?: DashboardMetrics;
  sentimentChartData: any;
  sentimentChartOptions: any;

  private subs = new Subscription();

  constructor(
    private dashboardService: DashboardService,
    private webSocketService: WebSocketService
  ) {
    this.sentimentChartOptions = {
      plugins: {
        legend: { display: false }
      },
      cutout: '70%'
    };
  }

  ngOnInit(): void {
    this.dashboardService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.updateChartData();
    });

    this.webSocketService.connect();
    this.subs.add(this.webSocketService.getDashboardUpdates().subscribe(update => {
      if (this.metrics && update.updatedMetric === 'totalFeedbacks') {
        this.metrics.totalFeedbacks = update.value;
      }
    }));
  }

  ngOnDestroy(): void {
    this.webSocketService.disconnect();
    this.subs.unsubscribe();
  }

  updateChartData(): void {
    if (!this.metrics) return;

    this.sentimentChartData = {
      labels: ['Positivo', 'Neutro', 'Negativo'],
      datasets: [
        {
          data: [
            this.metrics.sentimentDistribution.positive,
            this.metrics.sentimentDistribution.neutral,
            this.metrics.sentimentDistribution.negative
          ],
          backgroundColor: ['#22c55e', '#64748b', '#ef4444'],
          hoverBackgroundColor: ['#16a34a', '#475569', '#dc2626'],
          borderWidth: 0
        }
      ]
    };
  }

  getRiskSeverity(prob: number): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    if (prob > 0.7) return 'danger';
    if (prob > 0.4) return 'warn';
    return 'success';
  }
}
