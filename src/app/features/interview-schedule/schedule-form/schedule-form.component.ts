import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';

@Component({
  selector: 'app-schedule-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="schedule-form-container">
      <div class="header">
        <a routerLink="/interviews" class="back-link">← Cancelar</a>
        <h1>Agendar Nova Entrevista</h1>
      </div>

      <form [formGroup]="scheduleForm" (ngSubmit)="onSubmit()" class="card">
        <div class="form-grid">
          <div class="form-group">
            <label>Nome do Candidato</label>
            <input type="text" formControlName="candidateName">
          </div>
          <div class="form-group">
            <label>Email do Candidato</label>
            <input type="email" formControlName="candidateEmail">
          </div>
          <div class="form-group">
            <label>Data e Hora</label>
            <input type="datetime-local" formControlName="scheduledAt">
          </div>
          <div class="form-group">
            <label>Duração (minutos)</label>
            <input type="number" formControlName="duration">
          </div>
        </div>

        <div class="form-group checkbox-group">
          <input type="checkbox" id="consent" formControlName="recordingConsent">
          <label for="consent">Solicitar consentimento para gravação</label>
        </div>

        <button type="submit" [disabled]="scheduleForm.invalid" class="btn-submit">
          Confirmar Agendamento
        </button>
      </form>
    </div>
  `,
  styles: [`
    .header { margin-bottom: 2rem; }
    .back-link { text-decoration: none; color: var(--text-color-secondary); margin-right: 1rem; }
    .card { background: var(--surface-card); padding: 2rem; border-radius: 8px; border: 1px solid var(--surface-border); max-width: 600px; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; }
    input { width: 100%; padding: 0.75rem; border: 1px solid var(--surface-border); border-radius: 4px; }
    .checkbox-group { display: flex; align-items: center; gap: 0.5rem; }
    .checkbox-group input { width: auto; }
    .btn-submit { background: var(--primary-color); color: white; border: none; padding: 1rem 2rem; border-radius: 6px; font-weight: 700; cursor: pointer; margin-top: 1rem; }
  `]
})
export class ScheduleFormComponent {
  scheduleForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private interviewService: InterviewService,
    private router: Router
  ) {
    this.scheduleForm = this.fb.group({
      candidateName: ['', Validators.required],
      candidateEmail: ['', [Validators.required, Validators.email]],
      scheduledAt: ['', Validators.required],
      duration: [30, Validators.required],
      recordingConsent: [true]
    });
  }

  onSubmit() {
    if (this.scheduleForm.valid) {
      this.interviewService.createInterview(this.scheduleForm.value).subscribe(() => {
        this.router.navigate(['/interviews']);
      });
    }
  }
}
