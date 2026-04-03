import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ChartModule } from 'primeng/chart';
import { FeedbackService } from '../../core/services/feedback.service';
import { DashboardMetrics } from '../../core/models/feedback.model';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ChartModule],
  template: `
    <div class="grid" *ngIf="metrics">
      <div class="col-12 md:col-3" *ngFor="let stat of quickStats">
        <div class="surface-card p-4 border-round-lg shadow-1 flex justify-content-between align-items-center">
          <div>
            <span class="text-500 font-medium block mb-2">{{ stat.label }}</span>
            <span class="text-900 font-bold text-2xl">{{ stat.value }}</span>
          </div>
          <div class="bg-blue-50 border-round p-3">
            <i [class]="'pi ' + stat.icon + ' text-blue-500 text-xl'"></i>
          </div>
        </div>
      </div>

      <div class="col-12 lg:col-6">
        <p-card header="Distribuição de Sentimento">
          <p-chart type="doughnut" [data]="sentimentData" [options]="chartOptions"></p-chart>
        </p-card>
      </div>

      <div class="col-12 lg:col-6">
        <p-card header="Alunos em Risco de Evasão">
           <div class="flex flex-column gap-3">
             <div *ngFor="let risk of metrics.dropoutRisk" class="p-3 border-round-lg border-left-3 border-orange-500 bg-orange-50 flex justify-content-between align-items-center">
                <div>
                    <span class="font-bold block">{{ risk.studentName }}</span>
                    <small class="text-600">{{ risk.riskFactors.join(', ') }}</small>
                </div>
                <span class="text-orange-700 font-bold">{{ risk.dropoutProbability * 100 }}%</span>
             </div>
             <p *ngIf="metrics.dropoutRisk.length === 0" class="text-center text-500 my-4">Nenhum risco detectado no momento.</p>
           </div>
        </p-card>
      </div>
    </div>
  `
})
export class DashboardOverviewComponent implements OnInit {
  private feedbackService = inject(FeedbackService);
  metrics?: DashboardMetrics;
  quickStats: any[] = [];
  sentimentData: any;
  chartOptions = {
    plugins: {
      legend: {
        position: 'bottom'
      }
    },
    cutout: '60%'
  };

  ngOnInit() {
    this.feedbackService.getMetrics().subscribe(data => {
      this.metrics = data;
      this.quickStats = [
        { label: 'Total Feedbacks', value: data.totalFeedbacks, icon: 'pi-comment' },
        { label: 'Score Médio', value: data.averageScore, icon: 'pi-star' },
        { label: 'Score Qualidade', value: data.qualityScore + '%', icon: 'pi-check-circle' },
        { label: 'Top Problema', value: data.topIssues[0], icon: 'pi-exclamation-triangle' }
      ];

      this.sentimentData = {
        labels: ['Positivo', 'Negativo', 'Neutro'],
        datasets: [
          {
            data: [data.sentimentDistribution.positive, data.sentimentDistribution.negative, data.sentimentDistribution.neutral],
            backgroundColor: ['#4ade80', '#f87171', '#94a3b8'],
            hoverBackgroundColor: ['#22c55e', '#ef4444', '#64748b']
          }
        ]
      };
    });
  }
}
