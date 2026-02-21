import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, CardModule, RatingModule, FormsModule, SentimentBadgeComponent],
  template: `
    <p-card [header]="feedback.targetType" class="mb-3">
      <div class="flex justify-content-between align-items-center mb-2">
        <p-rating [(ngModel)]="feedback.score" [readonly]="true" ></p-rating>
        <app-sentiment-badge *ngIf="feedback.sentimentAnalysis"
          [sentiment]="feedback.sentimentAnalysis.classification"
          [label]="feedback.sentimentAnalysis.classification">
        </app-sentiment-badge>
      </div>
      <p>{{ feedback.content }}</p>
      <div class="footer text-sm text-500">
        {{ feedback.createdAt | date:'short' }}
      </div>
    </p-card>
  `
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
