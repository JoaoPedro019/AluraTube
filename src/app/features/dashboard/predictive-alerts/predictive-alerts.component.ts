import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { DashboardService } from '../../../core/services/dashboard.service';
import { StudentRisk } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-predictive-alerts',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule],
  template: `
    <div class="surface-card shadow-2 p-4 border-round mt-4">
      <div class="flex align-items-center justify-content-between mb-4">
        <div class="text-900 font-medium text-xl">Alertas Preditivos (Risco de Evasão)</div>
        <i class="pi pi-info-circle text-500 cursor-pointer"></i>
      </div>
      <p-table [value]="risks" [rows]="5" [paginator]="false" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Estudante</th>
            <th>Probabilidade</th>
            <th>Fatores de Risco</th>
            <th>Ação</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-risk>
          <tr>
            <td class="font-medium text-900">{{ risk.studentName }}</td>
            <td>
              <p-tag [value]="(risk.dropoutProbability * 100) + '%'" [severity]="getSeverity(risk.dropoutProbability)"></p-tag>
            </td>
            <td>
              <div class="flex gap-2 flex-wrap">
                <span *ngFor="let factor of risk.riskFactors" class="text-xs text-500 bg-50 px-2 py-1 border-round">{{ factor }}</span>
              </div>
            </td>
            <td>
              <button class="p-button p-button-text p-button-sm p-button-primary">Acompanhar</button>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `
})
export class PredictiveAlertsComponent implements OnInit {
  risks: StudentRisk[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit() {
    this.dashboardService.getStudentRiskList().subscribe(r => this.risks = r);
  }

  getSeverity(prob: number): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" {
    if (prob > 0.8) return 'danger';
    if (prob > 0.5) return 'warn';
    return 'info';
  }
}
