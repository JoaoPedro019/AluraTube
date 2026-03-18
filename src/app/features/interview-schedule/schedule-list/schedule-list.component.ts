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
        <h2>Entrevistas Agendadas</h2>
        <p-button label="Nova Entrevista" icon="pi pi-plus"></p-button>
      </div>

      <p-table [value]="interviews" [responsiveLayout]="'scroll'">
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
            <td>{{ interview.candidateName }}</td>
            <td>{{ interview.interviewerName }}</td>
            <td>{{ interview.scheduledAt | date:'short' }}</td>
            <td>
              <p-tag [value]="interview.status" [severity]="getStatusSeverity(interview.status)"></p-tag>
            </td>
            <td>
              <p-button icon="pi pi-video" label="Entrar" severity="success" [routerLink]="['/video-call/room', interview.id]" class="mr-2"></p-button>
              <p-button icon="pi pi-pencil" [text]="true"></p-button>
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
      case 'SCHEDULED': return 'info';
      case 'IN_PROGRESS': return 'success';
      case 'COMPLETED': return 'secondary';
      default: return 'warn';
    }
  }
}
