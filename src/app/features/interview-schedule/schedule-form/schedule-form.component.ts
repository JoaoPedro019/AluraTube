import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { DatePickerModule } from 'primeng/datepicker';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';

@Component({
  selector: 'app-schedule-form',
  standalone: true,
  imports: [CommonModule, InputTextModule, DatePickerModule, ButtonModule, FormsModule],
  template: `
    <div class="card p-4 surface-card border-round shadow-1 max-w-30rem mx-auto">
      <h2 class="mb-4">Agendar Nova Entrevista</h2>

      <div class="flex flex-column gap-3">
        <div class="flex flex-column gap-2">
          <label for="candidateName" class="font-medium">Nome do Candidato</label>
          <input pInputText id="candidateName" [(ngModel)]="interview.candidateName" placeholder="Ex: João Silva" />
        </div>

        <div class="flex flex-column gap-2">
          <label for="candidateEmail" class="font-medium">E-mail</label>
          <input pInputText id="candidateEmail" [(ngModel)]="interview.candidateEmail" placeholder="joao@example.com" />
        </div>

        <div class="flex flex-column gap-2">
          <label for="date" class="font-medium">Data e Hora</label>
          <p-datepicker id="date" [(ngModel)]="interview.scheduledAt" [showTime]="true" hourFormat="24"></p-datepicker>
        </div>

        <div class="flex justify-content-end gap-2 mt-3">
          <p-button label="Cancelar" severity="secondary" (click)="cancel()"></p-button>
          <p-button label="Agendar" icon="pi pi-check" (click)="save()"></p-button>
        </div>
      </div>
    </div>
  `
})
export class ScheduleFormComponent {
  interview: any = {
    candidateName: '',
    candidateEmail: '',
    scheduledAt: null,
    duration: 30,
    status: 'SCHEDULED'
  };

  constructor(private interviewService: InterviewService, private router: Router) {}

  save() {
    this.interviewService.createInterview(this.interview).subscribe(() => {
      this.router.navigate(['/interviews']);
    });
  }

  cancel() {
    this.router.navigate(['/interviews']);
  }
}
