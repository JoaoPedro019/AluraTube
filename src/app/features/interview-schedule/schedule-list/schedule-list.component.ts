import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { RouterModule } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, RouterModule],
  template: `
    <div class="p-4 surface-ground min-h-full">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-3xl font-bold text-900 mb-2">Entrevistas Agendadas</h1>
          <p class="text-600 m-0">Gerencie suas chamadas P2P com feedback automatizado via IA.</p>
        </div>
        <button pButton pRipple label="Novo Agendamento" icon="pi pi-calendar-plus" class="p-button-primary"></button>
      </div>

      <div class="surface-card shadow-2 p-4 border-round">
        <p-table [value]="interviews" [rows]="10" [paginator]="true">
          <ng-template pTemplate="header">
            <tr>
              <th>ID</th>
              <th>Candidato</th>
              <th>Horário</th>
              <th>Duração</th>
              <th>Status</th>
              <th>IA Status</th>
              <th>Ações</th>
            </tr>
          </ng-template>
          <ng-template pTemplate="body" let-i>
            <tr>
              <td><span class="font-medium text-900">{{ i.id }}</span></td>
              <td>
                <div class="flex flex-column">
                  <span class="font-bold text-900">{{ i.candidateName }}</span>
                  <span class="text-xs text-500">{{ i.candidateEmail }}</span>
                </div>
              </td>
              <td>{{ i.scheduledAt | date:'short' }}</td>
              <td>{{ i.duration }} min</td>
              <td>
                <p-tag [value]="i.status" [severity]="getStatusSeverity(i.status)"></p-tag>
              </td>
              <td>
                <div class="flex align-items-center gap-2">
                  <i class="pi pi-bolt text-purple-500" *ngIf="i.status === 'COMPLETED'"></i>
                  <span class="text-xs font-medium" [ngClass]="i.status === 'COMPLETED' ? 'text-purple-700' : 'text-500'">
                    {{ i.status === 'COMPLETED' ? 'Processado' : 'Aguardando' }}
                  </span>
                </div>
              </td>
              <td>
                <div class="flex gap-2">
                  <button *ngIf="i.status !== 'COMPLETED'" pButton pRipple label="Entrar" icon="pi pi-video" class="p-button-success p-button-sm" [routerLink]="['/video-call/room', i.id]"></button>
                  <button *ngIf="i.status === 'COMPLETED'" pButton pRipple label="Feedback IA" icon="pi pi-chart-line" class="p-button-help p-button-sm" [routerLink]="['/ai-feedback/viewer', i.id]"></button>
                  <button pButton pRipple icon="pi pi-ellipsis-v" class="p-button-text p-button-secondary"></button>
                </div>
              </td>
            </tr>
          </ng-template>
        </p-table>
      </div>
    </div>
  `
})
export class ScheduleListComponent implements OnInit {
  interviews: Interview[] = [];

  constructor(private interviewService: InterviewService) {}

  ngOnInit() {
    this.interviewService.getInterviews().subscribe(i => this.interviews = i);
  }

  getStatusSeverity(status: string): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" {
    switch (status) {
      case 'SCHEDULED': return 'info';
      case 'IN_PROGRESS': return 'success';
      case 'COMPLETED': return 'secondary';
      case 'CANCELLED': return 'danger';
      default: return 'info';
    }
  }
}
