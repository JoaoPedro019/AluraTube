import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterLink],
  template: `
    <div class="surface-card p-4 border-round shadow-2">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="text-2xl font-bold m-0 text-900">Agenda de Entrevistas</h2>
        <p-button label="Novo Agendamento" icon="pi pi-plus" size="small"></p-button>
      </div>

      <p-table [value]="interviews" responsiveLayout="scroll" styleClass="p-datatable-sm">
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
              <div class="flex flex-column">
                <span class="font-bold">{{interview.candidateName}}</span>
                <span class="text-sm text-600">{{interview.candidateEmail}}</span>
              </div>
            </td>
            <td>{{interview.scheduledAt | date: 'dd/MM/yyyy HH:mm'}}</td>
            <td>
              <span class="p-tag p-tag-info">{{interview.status}}</span>
            </td>
            <td>
              <div class="flex gap-2">
                <a [routerLink]="['/video-call']" class="p-button p-button-sm p-button-outlined">
                  <i class="pi pi-video mr-2"></i> Entrar
                </a>
                <a [routerLink]="['/ai-feedback', interview.id]" class="p-button p-button-sm p-button-secondary p-button-outlined">
                  <i class="pi pi-sparkles mr-2"></i> Feedback IA
                </a>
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
}
