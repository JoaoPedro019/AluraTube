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
        <h2>Entrevistas Agendadas</h2>
        <p-button label="Nova Entrevista" icon="pi pi-plus" routerLink="new"></p-button>
      </div>
      <p-table [value]="interviews" [responsiveLayout]="'scroll'">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Data</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>{{ interview.candidateName }}</td>
            <td>{{ interview.scheduledAt | date:'short' }}</td>
            <td>
              <p-tag [value]="interview.status" [severity]="getStatusSeverity(interview.status)"></p-tag>
            </td>
            <td>
              <p-button icon="pi pi-video" [rounded]="true" [text]="true" [routerLink]="['/video-call', interview.id]"></p-button>
              <p-button icon="pi pi-chart-line" [rounded]="true" [text]="true" [routerLink]="['/ai-feedback', interview.id]"></p-button>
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

  getStatusSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'info';
      case 'SCHEDULED': return 'warn';
      default: return 'secondary';
    }
  }
}
