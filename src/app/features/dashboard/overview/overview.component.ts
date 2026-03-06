import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardMetrics } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-dashboard-overview',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid" *ngIf="metrics">
      <div class="col-12 md:col-6 lg:col-3">
        <div class="surface-card shadow-2 p-3 border-round border-left-3 border-blue-500">
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Feedbacks Totais</span>
              <div class="text-900 font-medium text-xl">{{ metrics.totalFeedbacks }}</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-blue-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-comments text-blue-500 text-xl"></i>
            </div>
          </div>
          <span class="text-green-500 font-medium">+24% </span>
          <span class="text-500">desde o mês passado</span>
        </div>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <div class="surface-card shadow-2 p-3 border-round border-left-3 border-orange-500">
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Score Médio</span>
              <div class="text-900 font-medium text-xl">{{ metrics.averageScore }}/5</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-orange-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-star text-orange-500 text-xl"></i>
            </div>
          </div>
          <span class="text-green-500 font-medium">+0.2 </span>
          <span class="text-500">estável</span>
        </div>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <div class="surface-card shadow-2 p-3 border-round border-left-3 border-cyan-500">
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Estudantes em Risco</span>
              <div class="text-900 font-medium text-xl">{{ metrics.dropoutRisk.length }}</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-cyan-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-exclamation-triangle text-cyan-500 text-xl"></i>
            </div>
          </div>
          <span class="text-red-500 font-medium">Alertas Ativos</span>
        </div>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <div class="surface-card shadow-2 p-3 border-round border-left-3 border-purple-500">
          <div class="flex justify-content-between mb-3">
            <div>
              <span class="block text-500 font-medium mb-3">Qualidade IA</span>
              <div class="text-900 font-medium text-xl">{{ metrics.qualityScore }}%</div>
            </div>
            <div class="flex align-items-center justify-content-center bg-purple-100 border-round" style="width:2.5rem;height:2.5rem">
              <i class="pi pi-bolt text-purple-500 text-xl"></i>
            </div>
          </div>
          <span class="text-green-500 font-medium">Excepcional</span>
        </div>
      </div>
    </div>
  `
})
export class DashboardOverviewComponent implements OnInit {
  metrics?: DashboardMetrics;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getMetrics().subscribe(m => this.metrics = m);
  }
}
