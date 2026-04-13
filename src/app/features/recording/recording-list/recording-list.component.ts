import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecordingService } from '../../../core/services/recording.service';
import { Recording } from '../../../core/models/recording.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recording-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, RouterModule],
  template: `
    <div class="card">
        <h2 class="mb-4">Gravações de Entrevistas</h2>

        <p-table [value]="recordings" responsiveLayout="scroll">
            <ng-template pTemplate="header">
                <tr>
                    <th>ID</th>
                    <th>Data</th>
                    <th>Duração</th>
                    <th>Formato</th>
                    <th>Ações</th>
                </tr>
            </ng-template>
            <ng-template pTemplate="body" let-recording>
                <tr>
                    <td>{{ recording.id }}</td>
                    <td>{{ recording.startedAt | date:'short' }}</td>
                    <td>{{ recording.duration }}s</td>
                    <td>{{ recording.format }}</td>
                    <td>
                        <p-button icon="pi pi-chart-bar" label="Ver IA Feedback" severity="info" [rounded]="true" [routerLink]="['/ai-feedback', recording.interviewId]"></p-button>
                    </td>
                </tr>
            </ng-template>
        </p-table>
    </div>
  `
})
export class RecordingListComponent implements OnInit {
  recordings: Recording[] = [];

  constructor(private recordingService: RecordingService) {}

  ngOnInit() {
    // Mocking list since service only has stopRecording
    this.recordings = [
        {
            id: 'rec1',
            interviewId: '1',
            startedAt: new Date(),
            duration: 120,
            fileSize: 5000000,
            format: 'webm',
            uploadStatus: 'COMPLETED',
            uploadProgress: 100
        }
    ];
  }
}
