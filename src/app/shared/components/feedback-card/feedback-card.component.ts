import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, CardModule, RatingModule, FormsModule, SentimentBadgeComponent],
  template: `
    <p-card [header]="'Feedback #' + feedback.id" class="mb-3">
      <div class="flex justify-content-between align-items-center mb-2">
        <p-rating [(ngModel)]="feedback.score" [readonly]="true" [stars]="5"></p-rating>
        <app-sentiment-badge [sentiment]="feedback.sentimentAnalysis?.classification"></app-sentiment-badge>
      </div>
      <p class="m-0 text-700">{{ feedback.content }}</p>
      <div class="mt-3 flex gap-2">
        <span *ngFor="let cat of feedback.categories" class="px-2 py-1 bg-blue-50 text-blue-600 border-round text-xs font-medium">
          {{ cat }}
        </span>
      </div>
      <div class="mt-3 text-xs text-500">
        Enviado em: {{ feedback.createdAt | date:'short' }}
      </div>
    </p-card>
  `
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
