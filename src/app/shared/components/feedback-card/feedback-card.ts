import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge';
import { Feedback } from '../../../core/models/feedback.model';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, CardModule, RatingModule, FormsModule, SentimentBadgeComponent],
  template: `
    <p-card [header]="feedback.targetType + ' Feedback'" class="mb-3">
      <div class="flex justify-content-between mb-3">
        <p-rating [(ngModel)]="feedback.score" [readonly]="true" />
        <app-sentiment-badge [sentiment]="feedback.sentimentAnalysis?.classification" />
      </div>
      <p class="m-0 text-700">{{ feedback.content }}</p>
      <div class="flex gap-2 mt-3">
        <span *ngFor="let cat of feedback.categories" class="p-tag p-tag-secondary">{{ cat }}</span>
      </div>
      <div class="mt-3 pt-3 border-top-1 border-300 text-500 text-sm">
        {{ feedback.createdAt | date:'short' }}
      </div>
    </p-card>
  `
})
export class FeedbackCardComponent {
  @Input({ required: true }) feedback!: Feedback;
}
