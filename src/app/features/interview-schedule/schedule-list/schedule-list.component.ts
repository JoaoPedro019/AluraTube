import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-schedule-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="schedule-list-container">
      <div class="header">
        <h1>Entrevistas Agendadas</h1>
        <a routerLink="/interviews/new" class="btn-primary">Agendar Entrevista</a>
      </div>

      <div class="card list-card">
        <table class="data-table">
          <thead>
            <tr>
              <th>Candidato</th>
              <th>Data/Hora</th>
              <th>Duração</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let interview of interviews">
              <td>
                <div class="candidate-info">
                  <span class="name">{{ interview.candidateName }}</span>
                  <span class="email">{{ interview.candidateEmail }}</span>
                </div>
              </td>
              <td>{{ interview.scheduledAt | date:'short' }}</td>
              <td>{{ interview.duration }} min</td>
              <td>
                <span class="status-badge" [ngClass]="'status-' + interview.status.toLowerCase()">
                  {{ interview.status }}
                </span>
              </td>
              <td>
                <div class="actions">
                  <a [routerLink]="['/video-call', interview.id]" class="btn-action">Entrar</a>
                  <a [routerLink]="['/ai-feedback', interview.id]" class="btn-action secondary">Ver IA</a>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .btn-primary { background: var(--primary-color); color: white; padding: 0.75rem 1.5rem; border-radius: 6px; text-decoration: none; font-weight: 600; }
    .list-card { background: var(--surface-card); border-radius: 8px; border: 1px solid var(--surface-border); overflow: hidden; }
    .data-table { width: 100%; border-collapse: collapse; }
    .data-table th, .data-table td { padding: 1rem; text-align: left; border-bottom: 1px solid var(--surface-border); }
    .candidate-info { display: flex; flex-direction: column; }
    .candidate-info .name { font-weight: 600; }
    .candidate-info .email { font-size: 0.8rem; color: var(--text-color-secondary); }
    .status-badge { padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 700; }
    .status-scheduled { background: #E3F2FD; color: #1976D2; }
    .status-completed { background: #E8F5E9; color: #388E3C; }
    .actions { display: flex; gap: 0.5rem; }
    .btn-action { padding: 0.4rem 0.8rem; border-radius: 4px; text-decoration: none; font-size: 0.875rem; font-weight: 600; background: var(--primary-color); color: white; }
    .btn-action.secondary { background: var(--surface-ground); color: var(--text-color); border: 1px solid var(--surface-border); }
  `]
})
export class ScheduleListComponent implements OnInit {
  interviews: Interview[] = [];

  constructor(private interviewService: InterviewService) {}

  ngOnInit() {
    this.interviewService.getInterviews().subscribe(data => this.interviews = data);
  }
}
