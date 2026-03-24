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
      <p-table [value]="interviews" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Entrevistador</th>
            <th>Data/Hora</th>
            <th>Status</th>
            <th>Ação</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>{{ interview.candidateName }}<br><small class="text-secondary">{{ interview.candidateEmail }}</small></td>
            <td>{{ interview.interviewerName }}</td>
            <td>{{ interview.scheduledAt | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>
                <p-tag [severity]="getSeverity(interview.status)" [value]="interview.status"></p-tag>
            </td>
            <td>
              <a [routerLink]="['/video-call/room', interview.id]" pButton icon="pi pi-video" class="p-button-rounded p-button-success mr-2"></a>
              <a [routerLink]="['/ai-feedback', interview.id]" pButton icon="pi pi-chart-line" class="p-button-rounded p-button-help"></a>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `,
  styles: [`
    .card { background: var(--surface-card); padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
  `]
})
export class ScheduleListComponent implements OnInit {
  interviews: Interview[] = [];

  constructor(private interviewService: InterviewService) {}

  ngOnInit() {
    this.interviewService.getInterviews().subscribe(i => this.interviews = i);
  }

  getSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'IN_PROGRESS': return 'info';
      case 'SCHEDULED': return 'warn';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  }
}
