import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { InterviewService } from '../../../core/services/interview.service';

@Component({
  selector: 'app-schedule-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule, DatePickerModule, ButtonModule],
  template: `
    <div class="card p-fluid">
      <h2>Agendar Entrevista</h2>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div class="field">
          <label for="candidateName">Nome do Candidato</label>
          <input id="candidateName" type="text" pInputText formControlName="candidateName">
        </div>
        <div class="field">
          <label for="candidateEmail">E-mail do Candidato</label>
          <input id="candidateEmail" type="email" pInputText formControlName="candidateEmail">
        </div>
        <div class="field">
          <label for="scheduledAt">Data e Hora</label>
          <p-datepicker id="scheduledAt" formControlName="scheduledAt" [showTime]="true"></p-datepicker>
        </div>
        <div class="flex justify-content-end gap-2 mt-4">
          <p-button label="Cancelar" [text]="true" (onClick)="router.navigate(['/interviews'])"></p-button>
          <p-button label="Agendar" type="submit" [disabled]="form.invalid"></p-button>
        </div>
      </form>
    </div>
  `
})
export class ScheduleFormComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private interviewService: InterviewService, public router: Router) {
    this.form = this.fb.group({
      candidateName: ['', Validators.required],
      candidateEmail: ['', [Validators.required, Validators.email]],
      scheduledAt: [null, Validators.required]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.interviewService.createInterview(this.form.value).subscribe(() => {
        this.router.navigate(['/interviews']);
      });
    }
  }
}
