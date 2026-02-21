import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-recording-list',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule],
  template: `
    <div class="grid">
      <div class="col-12 md:col-6 lg:col-4" *ngFor="let rec of recordings">
        <p-card [header]="rec.name" subheader="Duração: {{ rec.duration }}">
          <div class="flex justify-content-end">
            <p-button label="Assistir" icon="pi pi-play"></p-button>
          </div>
        </p-card>
      </div>
    </div>
  `
})
export class RecordingListComponent {
  recordings = [
    { name: 'Entrevista João Silva', duration: '15:20' },
    { name: 'Entrevista Maria Souza', duration: '12:45' }
  ];
}
