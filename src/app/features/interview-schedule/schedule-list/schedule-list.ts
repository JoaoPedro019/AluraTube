import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, ButtonModule, TagModule],
  template: `
    <div class="card">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2>Agendamento de Entrevistas</h2>
        <button pButton label="Nova Entrevista" icon="pi pi-plus" [routerLink]="['/interviews/new']"></button>
      </div>

      <p-table [value]="interviews" responsiveLayout="scroll" [rows]="10" [paginator]="true">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Entrevistador</th>
            <th>Data/Hora</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>
              <div class="flex flex-column">
                <span class="font-bold">{{ interview.candidateName }}</span>
                <span class="text-sm text-secondary">{{ interview.candidateEmail }}</span>
              </div>
            </td>
            <td>{{ interview.interviewerName }}</td>
            <td>{{ interview.scheduledAt | date: 'dd/MM/yyyy HH:mm' }}</td>
            <td>
              <p-tag [value]="interview.status" [severity]="getStatusSeverity(interview.status)"></p-tag>
            </td>
            <td>
              <div class="flex gap-2">
                <button pButton icon="pi pi-video" class="p-button-rounded p-button-success" [routerLink]="['/video-call/room', interview.id]" pTooltip="Entrar na Sala"></button>
                <button pButton icon="pi pi-chart-bar" class="p-button-rounded p-button-info" [routerLink]="['/ai-feedback', interview.id]" pTooltip="Ver Feedback IA" *ngIf="interview.status === 'COMPLETED'"></button>
              </div>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `,
  styles: [`
    .text-secondary { color: var(--text-color-secondary); }
  `]
})
export class ScheduleListComponent implements OnInit {
  interviews: Interview[] = [];

  constructor(private interviewService: InterviewService) {}

  ngOnInit() {
    this.interviewService.getInterviews().subscribe(data => this.interviews = data);
  }

  getStatusSeverity(status: string): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'info';
      case 'SCHEDULED': return 'warn';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  }
}
