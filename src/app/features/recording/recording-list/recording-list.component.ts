import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-recording-list',
  standalone: true,
  imports: [CommonModule, CardModule, TableModule, ButtonModule],
  template: `
    <h1 class="text-3xl font-bold mb-4">Gravações de Entrevistas</h1>
    <p-card>
      <p-table [value]="recordings">
        <ng-template pTemplate="header">
          <tr>
            <th>Entrevista</th>
            <th>Duração</th>
            <th>Tamanho</th>
            <th>Data</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-rec>
          <tr>
            <td>#{{rec.interviewId}}</td>
            <td>{{rec.duration}}s</td>
            <td>{{rec.fileSize / 1024 / 1024 | number:'1.1-1'}} MB</td>
            <td>{{rec.date | date:'short'}}</td>
            <td>
              <p-button icon="pi pi-play" [text]="true" label="Assistir"></p-button>
              <p-button icon="pi pi-download" [text]="true" label="Baixar"></p-button>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </p-card>
  `
})
export class RecordingListComponent implements OnInit {
  recordings = [
    { interviewId: '1', duration: 2700, fileSize: 157286400, date: new Date() },
    { interviewId: '2', duration: 1800, fileSize: 104857600, date: new Date(Date.now() - 86400000) }
  ];

  ngOnInit() {}
}
