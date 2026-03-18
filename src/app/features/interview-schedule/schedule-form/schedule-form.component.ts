import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { InterviewService } from '../../../core/services/interview.service';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';

@Component({
  selector: 'app-schedule-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, DatePickerModule, ButtonModule, CheckboxModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="flex flex-column gap-3 max-w-25rem">
      <h3>Agendar Nova Entrevista</h3>

      <div class="flex flex-column gap-2">
        <label for="candidateName">Candidato</label>
        <input pInputText id="candidateName" formControlName="candidateName" />
      </div>

      <div class="flex flex-column gap-2">
        <label for="candidateEmail">Email</label>
        <input pInputText id="candidateEmail" formControlName="candidateEmail" />
      </div>

      <div class="flex flex-column gap-2">
        <label for="scheduledAt">Data e Hora</label>
        <p-datepicker id="scheduledAt" formControlName="scheduledAt" [showTime]="true"></p-datepicker>
      </div>

      <div class="flex align-items-center gap-2">
        <p-checkbox formControlName="recordingConsent" [binary]="true" inputId="consent"></p-checkbox>
        <label for="consent">Consentimento para gravação</label>
      </div>

      <p-button label="Agendar" type="submit" [disabled]="form.invalid"></p-button>
    </form>
  `
})
export class ScheduleFormComponent {
  private fb = inject(FormBuilder);
  private interviewService = inject(InterviewService);

  form: FormGroup = this.fb.group({
    candidateName: ['', Validators.required],
    candidateEmail: ['', [Validators.required, Validators.email]],
    scheduledAt: [new Date(), Validators.required],
    recordingConsent: [true]
  });

  onSubmit() {
    if (this.form.valid) {
      this.interviewService.createInterview(this.form.value as any).subscribe(() => {
        console.log('Agendado com sucesso');
      });
    }
  }
}
