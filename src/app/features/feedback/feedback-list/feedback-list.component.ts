import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge.component';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TableModule, ButtonModule, TagModule, SentimentBadgeComponent],
  template: `
    <div class="card">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Feedbacks Contínuos</h2>
        <p-button label="Novo Feedback" icon="pi pi-plus" routerLink="/feedback/new"></p-button>
      </div>

      <p-table [value]="feedbacks" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Destinatário</th>
            <th>Tipo</th>
            <th>Data</th>
            <th>Score</th>
            <th>Sentimento</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-fb>
          <tr>
            <td>{{ fb.targetId }}</td>
            <td><p-tag [value]="fb.targetType"></p-tag></td>
            <td>{{ fb.createdAt | date:'short' }}</td>
            <td>{{ fb.score }}/5</td>
            <td>
              <app-sentiment-badge
                *ngIf="fb.sentimentAnalysis"
                [classification]="fb.sentimentAnalysis.classification">
              </app-sentiment-badge>
            </td>
            <td>
              <p-tag [severity]="fb.status === 'ANALYZED' ? 'success' : 'info'" [value]="fb.status"></p-tag>
            </td>
            <td>
              <p-button icon="pi pi-eye" [text]="true"></p-button>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }
}
