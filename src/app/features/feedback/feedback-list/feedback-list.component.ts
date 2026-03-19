import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/all.models';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, TableModule, TagModule, ButtonModule],
  template: `
    <div class="card p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h1 class="m-0 text-2xl">Feedback Contínuo</h1>
        <p-button label="Novo Feedback" icon="pi pi-plus" (click)="onNewFeedback()"></p-button>
      </div>

      <p-table [value]="feedbacks" responsiveLayout="scroll">
        <ng-template pTemplate="header">
          <tr>
            <th>Destinatário</th>
            <th>Tipo</th>
            <th>Data</th>
            <th>Sentimento</th>
            <th>Nota</th>
            <th>Status</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-feedback>
          <tr>
            <td>{{feedback.targetId}} (Estudante)</td>
            <td>{{feedback.targetType}}</td>
            <td>{{feedback.createdAt | date:'short'}}</td>
            <td>
              <p-tag [value]="feedback.sentimentAnalysis?.classification" [severity]="getSentimentSeverity(feedback.sentimentAnalysis?.classification)"></p-tag>
            </td>
            <td>
               <i class="pi pi-star-fill text-yellow-500 mr-2"></i>
               <span class="font-bold">{{feedback.score}}</span>
            </td>
            <td>
              <p-tag [value]="feedback.status" severity="secondary"></p-tag>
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

  getSentimentSeverity(sentiment?: string) {
    switch (sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'info';
      default: return 'secondary';
    }
  }

  onNewFeedback() {
    console.log('Navegar para formulário de feedback');
  }
}
