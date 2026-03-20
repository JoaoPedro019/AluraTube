import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge.component';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, CardModule, ScoreGaugeComponent],
  template: `
    <div *ngIf="metrics" class="flex flex-column gap-4">
      <div class="grid">
        <div class="col-12 md:col-3">
          <p-card header="Total Feedbacks" styleClass="h-full">
            <div class="text-4xl font-bold">{{ metrics.totalFeedbacks }}</div>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Média Score" styleClass="h-full">
            <div class="text-4xl font-bold">{{ metrics.averageScore }}</div>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Qualidade Geral" styleClass="h-full">
             <app-score-gauge [score]="metrics.qualityScore" label="Geral"></app-score-gauge>
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Sentimento Positivo" styleClass="h-full">
            <div class="text-4xl font-bold text-green-500">{{ metrics.sentimentDistribution.positive }}</div>
          </p-card>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 md:col-8">
           <p-card header="Risco de Desistência" styleClass="h-full">
              <div *ngFor="let risk of metrics.dropoutRisk" class="flex justify-content-between align-items-center p-3 border-bottom-1 border-200">
                <div>
                  <div class="font-bold">{{ risk.studentName }}</div>
                  <div class="text-xs text-500">{{ risk.riskFactors.join(', ') }}</div>
                </div>
                <div class="text-red-500 font-bold">{{ risk.dropoutProbability * 100 }}%</div>
              </div>
           </p-card>
        </div>
        <div class="col-12 md:col-4">
           <p-card header="Principais Problemas" styleClass="h-full">
             <div *ngFor="let issue of metrics.topIssues" class="mb-2">
               <span class="p-tag p-tag-danger">{{ issue }}</span>
             </div>
           </p-card>
        </div>
      </div>
    </div>
  `
})
export class OverviewComponent implements OnInit {
  metrics?: DashboardMetrics;
  constructor(private dashService: DashboardService) {}
  ngOnInit() {
    this.dashService.getMetrics().subscribe(data => this.metrics = data);
  }
}
