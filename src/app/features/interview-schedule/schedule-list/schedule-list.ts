import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, TagModule, RouterLink],
  template: `
    <div class="card p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h1 class="text-2xl font-bold m-0">Agenda de Entrevistas</h1>
        <p-button label="Agendar Nova" icon="pi pi-plus" [routerLink]="['new']" />
      </div>
      <p-table [value]="(interviews$ | async) || []" [responsiveLayout]="'scroll'">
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
            <td>
              <div class="font-bold">{{ interview.candidateName }}</div>
              <div class="text-600 text-sm">{{ interview.candidateEmail }}</div>
            </td>
            <td>{{ interview.scheduledAt | date:'short' }}</td>
            <td>{{ interview.duration }} min</td>
            <td><p-tag [value]="interview.status" [severity]="getStatusSeverity(interview.status)" /></td>
            <td>
              <p-button icon="pi pi-video" [rounded]="true" [text]="true" [routerLink]="['/video-call', interview.id]" pTooltip="Entrar na sala" />
              <p-button icon="pi pi-sparkles" [rounded]="true" [text]="true" severity="success" [routerLink]="['/ai-feedback', interview.id]" pTooltip="Feedback IA" *ngIf="interview.status === 'COMPLETED'" />
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `
})
export class ScheduleListComponent implements OnInit {
  interviews$!: Observable<Interview[]>;

  constructor(private interviewService: InterviewService) {}

  ngOnInit() {
    this.interviews$ = this.interviewService.getInterviews();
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
