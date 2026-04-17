import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, CardModule, SentimentBadgeComponent, RouterModule],
  template: `
    <div class="flex justify-content-between align-items-center mb-4">
      <h1 class="text-3xl font-bold m-0">Feedbacks Contínuos</h1>
      <p-button label="Novo Feedback" icon="pi pi-plus" routerLink="new"></p-button>
    </div>

    <p-card>
      <p-table [value]="feedbacks" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Destinatário</th>
            <th>Tipo</th>
            <th>Score</th>
            <th>Sentimento</th>
            <th>Data</th>
            <th>Ações</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-feedback>
          <tr>
            <td>{{feedback.targetId}}</td>
            <td>{{feedback.targetType}}</td>
            <td>{{feedback.score}}/5</td>
            <td>
              <app-sentiment-badge
                *ngIf="feedback.sentimentAnalysis"
                [classification]="feedback.sentimentAnalysis.classification">
              </app-sentiment-badge>
            </td>
            <td>{{feedback.createdAt | date:'short'}}</td>
            <td>
              <p-button icon="pi pi-eye" [text]="true" [routerLink]="['detail', feedback.id]"></p-button>
            </td>
          </tr>
        </ng-template>
      </p-table>
    </p-card>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }
}
