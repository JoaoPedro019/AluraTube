import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { CheckboxModule } from 'primeng/checkbox';
import { InterviewService } from '../../../core/services/interview.service';

@Component({
  selector: 'app-schedule-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ButtonModule, InputTextModule, DatePickerModule, CheckboxModule],
  template: `
    <div class="card p-fluid">
      <h2 class="mb-4">Agendar Nova Entrevista</h2>

      <form [formGroup]="scheduleForm" (ngSubmit)="onSubmit()">
        <div class="grid">
          <div class="col-12 md:col-6">
            <div class="field">
              <label for="candidateName">Nome do Candidato</label>
              <input id="candidateName" pInputText formControlName="candidateName" placeholder="Ex: João Silva" />
            </div>
            <div class="field">
              <label for="candidateEmail">E-mail do Candidato</label>
              <input id="candidateEmail" pInputText formControlName="candidateEmail" placeholder="joao@example.com" />
            </div>
          </div>
          <div class="col-12 md:col-6">
            <div class="field">
              <label for="interviewerName">Nome do Entrevistador</label>
              <input id="interviewerName" pInputText formControlName="interviewerName" placeholder="Ex: Maria Gestora" />
            </div>
            <div class="field">
              <label for="scheduledAt">Data e Hora</label>
              <p-datepicker id="scheduledAt" formControlName="scheduledAt" [showTime]="true" hourFormat="24" placeholder="DD/MM/YYYY HH:MM"></p-datepicker>
            </div>
          </div>
          <div class="col-12">
            <div class="field-checkbox mb-4">
              <p-checkbox formControlName="recordingConsent" binary="true" inputId="consent"></p-checkbox>
              <label for="consent" class="ml-2">Solicitar consentimento para gravação e análise de IA</label>
            </div>
          </div>
          <div class="col-12 flex gap-2">
            <button pButton label="Agendar" icon="pi pi-check" class="w-auto" type="submit" [disabled]="scheduleForm.invalid"></button>
            <button pButton label="Cancelar" icon="pi pi-times" class="p-button-secondary w-auto" type="button" [routerLink]="['/interviews']"></button>
          </div>
        </div>
      </form>
    </div>
  `,
  styles: [`
    .field { margin-bottom: 1.5rem; }
  `]
})
export class ScheduleFormComponent {
  scheduleForm: FormGroup;

  constructor(private fb: FormBuilder, private interviewService: InterviewService, private router: Router) {
    this.scheduleForm = this.fb.group({
      candidateName: ['', Validators.required],
      candidateEmail: ['', [Validators.required, Validators.email]],
      interviewerName: ['', Validators.required],
      scheduledAt: [null, Validators.required],
      recordingConsent: [true]
    });
  }

  onSubmit() {
    if (this.scheduleForm.valid) {
      this.interviewService.createInterview({
        ...this.scheduleForm.value,
        status: 'SCHEDULED',
        duration: 45,
        roomLink: `/video-call/room/${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date(),
        updatedAt: new Date()
      }).subscribe(() => {
        this.router.navigate(['/interviews']);
      });
    }
  }
}
