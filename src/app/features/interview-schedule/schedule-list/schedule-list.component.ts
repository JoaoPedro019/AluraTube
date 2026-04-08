import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { Tag } from 'primeng/tag';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, ButtonModule, Tag],
  template: `
    <div class="card">
      <div class="flex justify-content-between align-items-center mb-4">
        <h1 class="text-3xl font-bold m-0">Minhas Entrevistas</h1>
        <button pButton label="Agendar Nova" icon="pi pi-plus"></button>
      </div>

      <p-table [value]="interviews" [paginator]="true" [rows]="10" responsiveLayout="scroll">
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
            <td class="font-bold">{{ interview.candidateName }}</td>
            <td>{{ interview.scheduledAt | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>{{ interview.duration }} min</td>
            <td>
              <p-tag [value]="interview.status" [severity]="getStatusSeverity(interview.status)"></p-tag>
            </td>
            <td>
              <div class="flex gap-2">
                <button pButton icon="pi pi-video" class="p-button-rounded p-button-info"
                        *ngIf="interview.status === 'SCHEDULED' || interview.status === 'WAITING'"
                        title="Entrar na Sala"></button>
                <button pButton icon="pi pi-file-edit" class="p-button-rounded p-button-success"
                        *ngIf="interview.status === 'COMPLETED' && interview.feedbackStatus === 'COMPLETED'"
                        [routerLink]="['/interviews', interview.id, 'feedback']"
                        title="Ver Feedback IA"></button>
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

  ngOnInit() {
    this.interviewService.getInterviews().subscribe(data => {
      this.interviews = data;
    });
  }

  getStatusSeverity(status: string): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (status) {
      case 'COMPLETED': return 'success';
      case 'SCHEDULED': return 'info';
      case 'IN_PROGRESS': return 'warn';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  }
}
