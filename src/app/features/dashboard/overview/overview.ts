import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { DashboardChartsComponent } from '../charts/charts';
import { PredictiveAlertsComponent } from '../predictive-alerts/predictive-alerts';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule, DashboardChartsComponent, PredictiveAlertsComponent, ScoreGaugeComponent],
  template: `
    <div *ngIf="metrics" class="grid">
      <div class="col-12 md:col-3">
        <div class="card p-3 text-center border-round shadow-1">
          <span class="block text-500 font-medium mb-3">Total Feedbacks</span>
          <div class="text-900 font-medium text-xl">{{ metrics.totalFeedbacks }}</div>
        </div>
      </div>
      <div class="col-12 md:col-3">
        <div class="card p-3 text-center border-round shadow-1">
          <span class="block text-500 font-medium mb-3">Média de Notas</span>
          <div class="text-900 font-medium text-xl">{{ metrics.averageScore }} / 5</div>
        </div>
      </div>
      <div class="col-12 md:col-6 flex justify-content-center">
        <app-score-gauge [score]="metrics.qualityScore" label="Qualidade Geral"></app-score-gauge>
      </div>

      <div class="col-12 md:col-6">
        <h3>Distribuição de Sentimento</h3>
        <app-dashboard-charts [distribution]="metrics.sentimentDistribution"></app-dashboard-charts>
      </div>

      <div class="col-12 md:col-6">
        <app-predictive-alerts [risks]="metrics.dropoutRisk"></app-predictive-alerts>
      </div>
    </div>
  `
})
export class DashboardOverviewComponent implements OnInit {
  metrics: DashboardMetrics | null = null;
  constructor(private dashboardService: DashboardService) {}
  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(data => this.metrics = data);
  }
}
