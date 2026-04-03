import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InterviewService } from '../../core/services/interview.service';
import { Interview } from '../../core/models/interview.model';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, ButtonModule, TagModule],
  template: `
    <div class="surface-card p-4 border-round-lg shadow-1">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="text-2xl font-bold m-0">Minhas Entrevistas</h2>
        <p-button label="Nova Entrevista" icon="pi pi-plus" [routerLink]="['/interviews/new']"></p-button>
      </div>

      <p-table [value]="interviews" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Candidato</th>
            <th>Data e Hora</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-interview>
          <tr>
            <td>
              <div class="flex align-items-center">
                <span class="font-medium mr-1">{{ interview.candidateName }}</span>
                <small class="text-500">({{ interview.candidateEmail }})</small>
              </div>
            </td>
            <td>{{ interview.scheduledAt | date: 'dd/MM/yyyy HH:mm' }}</td>
            <td>
              <p-tag [severity]="getStatusSeverity(interview.status)" [value]="interview.status"></p-tag>
            </td>
            <td>
              <p-button icon="pi pi-video" severity="info" class="mr-2"
                       [routerLink]="['/video-call', interview.id]"
                       [disabled]="interview.status === 'COMPLETED' || interview.status === 'CANCELLED'"></p-button>
              <p-button icon="pi pi-chart-bar" severity="secondary"
                       [routerLink]="['/ai-feedback', interview.id]"
                       [disabled]="interview.status !== 'COMPLETED'"></p-button>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `
})
export class ScheduleListComponent implements OnInit {
  private interviewService = inject(InterviewService);
  interviews: Interview[] = [];

  ngOnInit() {
    this.interviewService.getInterviews().subscribe(data => this.interviews = data);
  }

  getStatusSeverity(status: string): "success" | "danger" | "warn" | "info" | "secondary" | "contrast" | undefined {
    switch (status) {
      case 'SCHEDULED': return 'info';
      case 'IN_PROGRESS': return 'warn';
      case 'COMPLETED': return 'success';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  }
}
