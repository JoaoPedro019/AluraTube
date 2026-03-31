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
    <div class="card p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-800 m-0">Agendamentos de Entrevistas</h2>
          <p class="text-secondary m-0">Gerencie e acompanhe o status das entrevistas online</p>
        </div>
        <p-button label="Novo Agendamento" icon="pi pi-plus" severity="primary"></p-button>
      </div>

      <p-table [value]="interviews" [responsiveLayout]="'scroll'" styleClass="p-datatable-striped">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Data e Hora</th>
            <th>Duração</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>
              <div class="flex flex-column">
                <span class="font-bold">{{ interview.candidateName }}</span>
                <span class="text-xs text-secondary">{{ interview.candidateEmail }}</span>
              </div>
            </td>
            <td>{{ interview.scheduledAt | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>{{ interview.duration }} min</td>
            <td>
              <p-tag [severity]="getStatusSeverity(interview.status)" [value]="interview.status"></p-tag>
            </td>
            <td>
              <div class="flex gap-2">
                <p-button
                  *ngIf="interview.status === 'SCHEDULED' || interview.status === 'WAITING'"
                  label="Entrar na Sala"
                  icon="pi pi-video"
                  size="small"
                  [routerLink]="['/interviews/call', interview.id]">
                </p-button>
                <p-button
                  *ngIf="interview.status === 'COMPLETED'"
                  label="Ver Feedback"
                  icon="pi pi-chart-bar"
                  size="small"
                  severity="secondary"
                  routerLink="/interviews/feedback">
                </p-button>
              </div>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `
})
export class ScheduleListComponent implements OnInit {
  interviews: Interview[] = [];

  constructor(private interviewService: InterviewService) {}

  ngOnInit(): void {
    this.interviewService.getInterviews().subscribe(data => {
      this.interviews = data;
    });
  }

  getStatusSeverity(status: string): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'SCHEDULED': return 'info';
      case 'WAITING': return 'warn';
      case 'IN_PROGRESS': return 'info';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  }
}
