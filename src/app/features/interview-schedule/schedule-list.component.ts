import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../core/services/interview.service';
import { Interview } from '../../core/models/interview.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule],
  template: `
    <div class="p-card shadow-2 p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Entrevistas Agendadas</h2>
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
            <td>{{ interview.scheduledAt | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>{{ interview.status }}</td>
            <td>
              <div class="flex gap-2">
                <p-button [routerLink]="['/video-call', interview.id]" icon="pi pi-video" severity="success" label="Entrar" *ngIf="interview.status === 'SCHEDULED'"></p-button>
                <p-button [routerLink]="['/ai-feedback', interview.id]" icon="pi pi-chart-bar" severity="info" label="IA Feedback" *ngIf="interview.status === 'COMPLETED'"></p-button>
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
    this.interviewService.getInterviews().subscribe((data: Interview[]) => this.interviews = data);
  }
}
