import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, RouterModule],
  template: `
    <div class="card">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Entrevistas Agendadas</h2>
        <p-button label="Agendar Nova" icon="pi pi-plus"></p-button>
      </div>

      <p-table [value]="interviews" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Interviesador</th>
            <th>Data/Hora</th>
            <th>Duração</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>
              <div class="font-bold">{{ interview.candidateName }}</div>
              <div class="text-xs text-500">{{ interview.candidateEmail }}</div>
            </td>
            <td>{{ interview.interviewerName }}</td>
            <td>{{ interview.scheduledAt | date:'short' }}</td>
            <td>{{ interview.duration }} min</td>
            <td>
              <p-tag [value]="interview.status" [severity]="getStatusSeverity(interview.status)"></p-tag>
            </td>
            <td>
              <a [routerLink]="['/video-call', interview.id]" class="p-button p-button-sm p-button-primary mr-2 text-decoration-none">
                <i class="pi pi-video mr-1"></i> Entrar
              </a>
              <a *ngIf="interview.status === 'COMPLETED'" [routerLink]="['/ai-feedback', interview.id]" class="p-button p-button-sm p-button-secondary text-decoration-none">
                <i class="pi pi-sparkles mr-1"></i> Feedback IA
              </a>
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

  ngOnInit() {
    this.interviewService.getInterviews().subscribe(data => this.interviews = data);
  }

  getStatusSeverity(status: string): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'info';
      case 'WAITING': return 'warn';
      case 'SCHEDULED': return 'secondary';
      default: return 'secondary';
    }
  }
}
