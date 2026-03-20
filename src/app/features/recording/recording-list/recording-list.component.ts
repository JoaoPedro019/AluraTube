import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';

@Component({
  selector: 'app-recording-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule],
  template: `
    <div class="surface-card p-4 border-round shadow-1">
      <h2 class="mt-0">Gravações</h2>
      <p-table [value]="recordings" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Entrevista</th>
            <th>Data</th>
            <th>Tamanho</th>
            <th>Formato</th>
            <th>Ação</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-rec>
          <tr>
            <td>{{ rec.candidateName }}</td>
            <td>{{ rec.createdAt | date:'short' }}</td>
            <td>45 MB</td>
            <td>webm</td>
            <td>
              <p-button icon="pi pi-play" label="Play" severity="info"></p-button>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `
})
export class RecordingListComponent implements OnInit {
  recordings: Interview[] = [];
  constructor(private interviewService: InterviewService) {}
  ngOnInit() {
    this.interviewService.getInterviews().subscribe(data => this.recordings = data);
  }
}
