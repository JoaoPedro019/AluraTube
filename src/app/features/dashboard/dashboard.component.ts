import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardOverviewComponent } from './overview/overview.component';
import { DashboardChartsComponent } from './charts/charts.component';
import { PredictiveAlertsComponent } from './predictive-alerts/predictive-alerts.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DashboardOverviewComponent, DashboardChartsComponent, PredictiveAlertsComponent],
  template: `
    <div class="p-4 bg-surface-ground min-h-full">
      <div class="flex flex-column md:flex-row md:align-items-start md:justify-content-between mb-4">
        <div>
          <h1 class="text-3xl font-bold text-900 mb-2">Painel de Métricas</h1>
          <p class="text-600 m-0">Visão consolidada de feedbacks e insights preditivos do CIEE.</p>
        </div>
        <div class="mt-3 md:mt-0 flex gap-2">
          <button class="p-button p-button-outlined p-button-secondary">
            <i class="pi pi-download mr-2"></i>Exportar Relatório
          </button>
          <button class="p-button p-button-primary">
            <i class="pi pi-refresh mr-2"></i>Atualizar Dados
          </button>
        </div>
      </div>

      <app-dashboard-overview></app-dashboard-overview>
      <app-dashboard-charts></app-dashboard-charts>
      <app-predictive-alerts></app-predictive-alerts>
    </div>
  `
})
export class DashboardComponent {}
