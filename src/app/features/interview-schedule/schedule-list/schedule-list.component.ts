import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, ButtonModule, TagModule],
  template: `
    <div class="card">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Agendamento de Entrevistas</h2>
        <p-button label="Agendar Nova" icon="pi pi-calendar-plus"></p-button>
      </div>

      <p-table [value]="interviews" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Data/Hora</th>
            <th>Duração</th>
            <th>Status</th>
            <th>IA Feedback</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>
              <div class="flex flex-column">
                <span class="font-bold">{{ interview.candidateName }}</span>
                <small class="text-500">{{ interview.candidateEmail }}</small>
              </div>
            </td>
            <td>{{ interview.scheduledAt | date:'medium' }}</td>
            <td>{{ interview.duration }} min</td>
            <td>
              <p-tag [severity]="getStatusSeverity(interview.status)" [value]="interview.status"></p-tag>
            </td>
            <td>
               <p-button *ngIf="interview.status === 'COMPLETED'"
                         label="Ver Feedback"
                         icon="pi pi-sparkles"
                         [text]="true"
                         [routerLink]="['/ai-feedback', interview.id]">
               </p-button>
               <span *ngIf="interview.status !== 'COMPLETED'" class="text-400 italic">Indisponível</span>
            </td>
            <td>
              <p-button *ngIf="interview.status === 'SCHEDULED' || interview.status === 'WAITING'"
                         label="Entrar"
                         icon="pi pi-video"
                         severity="success"
                         [routerLink]="['/video-call', interview.id]">
              </p-button>
              <p-button *ngIf="interview.status === 'COMPLETED'"
                         label="Ver Gravação"
                         icon="pi pi-play"
                         [text]="true">
              </p-button>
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

  getStatusSeverity(status: string): "success" | "info" | "secondary" | "danger" | "warn" | undefined {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'info';
      case 'SCHEDULED': return 'warn';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  }
}
