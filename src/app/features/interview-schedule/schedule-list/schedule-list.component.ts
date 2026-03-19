import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/all.models';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, RouterModule, TableModule, ButtonModule, TagModule],
  template: `
    <div class="card p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h1 class="m-0 text-2xl">Próximas Entrevistas</h1>
        <p-button label="Agendar Entrevista" icon="pi pi-plus" (click)="onSchedule()"></p-button>
      </div>

      <p-table [value]="interviews" responsiveLayout="scroll">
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
            <td>
              <div class="flex flex-column">
                <span class="font-bold">{{interview.candidateName}}</span>
                <span class="text-sm text-500">{{interview.candidateEmail}}</span>
              </div>
            </td>
            <td>{{interview.scheduledAt | date: 'short'}}</td>
            <td>
              <p-tag [value]="interview.status" [severity]="getStatusSeverity(interview.status)"></p-tag>
            </td>
            <td>
              <p-button icon="pi pi-video" (click)="onJoin(interview.id)" [rounded]="true" [text]="true" tooltip="Entrar na sala"></p-button>
              <p-button icon="pi pi-chart-bar" (click)="onViewFeedback(interview.id)" [rounded]="true" [text]="true" severity="secondary" tooltip="Ver feedback IA"></p-button>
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

  getStatusSeverity(status: string) {
    switch (status) {
      case 'SCHEDULED': return 'info';
      case 'IN_PROGRESS': return 'success';
      case 'COMPLETED': return 'secondary';
      default: return 'warn';
    }
  }

  onSchedule() {
    console.log('Agendar nova entrevista');
  }

  onJoin(id: string) {
      // In a real app we would navigate using Router
      console.log('Navegar para sala:', id);
  }

  onViewFeedback(id: string) {
      console.log('Navegar para feedback:', id);
  }
}
