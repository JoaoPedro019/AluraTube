import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { TooltipModule } from 'primeng/tooltip';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, CardModule, TagModule, TooltipModule, RouterModule],
  template: `
    <div class="flex justify-content-between align-items-center mb-4">
      <h1 class="text-3xl font-bold m-0">Entrevistas Agendadas</h1>
      <p-button label="Agendar Entrevista" icon="pi pi-calendar-plus"></p-button>
    </div>

    <p-card>
      <p-table [value]="interviews" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Data</th>
            <th>Duração</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>
              <div class="font-bold">{{interview.candidateName}}</div>
              <div class="text-sm text-500">{{interview.candidateEmail}}</div>
            </td>
            <td>{{interview.scheduledAt | date:'short'}}</td>
            <td>{{interview.duration}} min</td>
            <td>
              <p-tag [severity]="getStatusSeverity(interview.status)" [value]="interview.status"></p-tag>
            </td>
            <td>
              <div class="flex gap-2">
                <p-button icon="pi pi-video" severity="success" [text]="true" [routerLink]="['/video-call', interview.id]" pTooltip="Entrar na sala"></p-button>
                <p-button icon="pi pi-chart-line" severity="info" [text]="true" [routerLink]="['/ai-feedback', interview.id]" pTooltip="Ver Feedback IA"></p-button>
              </div>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </p-card>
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
      case 'CANCELLED': return 'danger';
      default: return 'info';
    }
  }
}
