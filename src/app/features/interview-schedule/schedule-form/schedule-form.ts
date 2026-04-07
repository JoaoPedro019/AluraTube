import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { InterviewService } from '../../../core/services/interview.service';

@Component({
  selector: 'app-schedule-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CardModule, InputTextModule, DatePickerModule, InputNumberModule, CheckboxModule, ButtonModule, RouterLink],
  template: `
    <div class="flex justify-content-center p-4">
      <p-card header="Agendar Entrevista" class="w-full md:w-8 lg:w-6">
        <form [formGroup]="scheduleForm" (ngSubmit)="onSubmit()" class="flex flex-column gap-4">
          <div class="flex flex-column gap-2">
            <label for="candidateName">Nome do Candidato</label>
            <input pInputText id="candidateName" formControlName="candidateName" />
          </div>
          <div class="flex flex-column gap-2">
            <label for="candidateEmail">E-mail do Candidato</label>
            <input pInputText id="candidateEmail" formControlName="candidateEmail" type="email" />
          </div>
          <div class="flex flex-row gap-4">
            <div class="flex flex-column gap-2 flex-grow-1">
              <label for="scheduledAt">Data e Hora</label>
              <p-datepicker id="scheduledAt" formControlName="scheduledAt" [showTime]="true" />
            </div>
            <div class="flex flex-column gap-2">
              <label for="duration">Duração (min)</label>
              <p-inputnumber id="duration" formControlName="duration" [showButtons]="true" [min]="15" [max]="120" />
            </div>
          </div>
          <div class="flex align-items-center gap-2">
            <p-checkbox formControlName="recordingConsent" [binary]="true" id="consent" />
            <label for="consent">Solicitar consentimento de gravação</label>
          </div>
          <div class="flex justify-content-end gap-2 mt-4">
            <p-button label="Cancelar" icon="pi pi-times" [text]="true" severity="secondary" routerLink="/interviews" />
            <p-button label="Agendar" icon="pi pi-check" type="submit" [disabled]="scheduleForm.invalid" [loading]="loading" />
          </div>
        </form>
      </p-card>
    </div>
  `
})
export class ScheduleFormComponent {
  scheduleForm: FormGroup;
  loading = false;

  constructor(private fb: FormBuilder, private interviewService: InterviewService, private router: Router) {
    this.scheduleForm = this.fb.group({
      candidateName: ['', Validators.required],
      candidateEmail: ['', [Validators.required, Validators.email]],
      scheduledAt: [new Date(), Validators.required],
      duration: [45, Validators.required],
      recordingConsent: [true]
    });
  }

  onSubmit() {
    if (this.scheduleForm.valid) {
      this.loading = true;
      this.interviewService.scheduleInterview(this.scheduleForm.value).subscribe(() => {
        this.loading = false;
        this.router.navigate(['/interviews']);
      });
    }
  }
}
