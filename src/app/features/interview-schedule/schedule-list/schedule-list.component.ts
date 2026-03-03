import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, RouterModule],
  template: `
    <div class="card">
      <h2>Entrevistas Agendadas</h2>
      <p-table [value]="interviews" [rows]="10" [paginator]="true">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Data/Hora</th>
            <th>Duração</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>{{interview.candidateName}}</td>
            <td>{{interview.scheduledAt | date:'dd/MM/yyyy HH:mm'}}</td>
            <td>{{interview.duration}} min</td>
            <td>
              <p-tag [value]="interview.status" [severity]="getSeverity(interview.status)"></p-tag>
            </td>
            <td>
              <p-button icon="pi pi-video" [rounded]="true" [text]="true" [routerLink]="['/video-call', interview.id]"></p-button>
              <p-button icon="pi pi-file" [rounded]="true" [text]="true" [routerLink]="['/ai-feedback', interview.id]" severity="info"></p-button>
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
    this.interviewService.getInterviews().subscribe(res => this.interviews = res);
  }

  getSeverity(status: string): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'SCHEDULED': return 'info';
      case 'IN_PROGRESS': return 'warn';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  }
}
