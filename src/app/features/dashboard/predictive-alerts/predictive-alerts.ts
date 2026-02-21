import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageModule } from 'primeng/message';
import { StudentRisk } from '../../../core/models/dashboard.model';

@Component({
  selector: 'app-predictive-alerts',
  standalone: true,
  imports: [CommonModule, MessageModule],
  template: `
    <div class="card">
      <h3>Alertas Preditivos (Risco de Evasão)</h3>
      <div *ngFor="let risk of risks" class="mb-3">
        <p-message severity="warn" [text]="risk.studentName + ' - Risco: ' + (risk.dropoutProbability * 100) + '%'"></p-message>
        <div class="text-sm mt-1 ml-4 text-500">Fatores: {{ risk.riskFactors.join(', ') }}</div>
      </div>
    </div>
  `
})
export class PredictiveAlertsComponent {
  @Input() risks: StudentRisk[] = [];
}
