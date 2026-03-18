import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge.component';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, CardModule, SentimentBadgeComponent],
  template: `
    <p-card [header]="'Feedback - ' + feedback.targetType" styleClass="mb-3">
      <div class="flex justify-content-between mb-2">
        <app-sentiment-badge [sentiment]="feedback.sentimentAnalysis?.classification || 'NEUTRAL'"></app-sentiment-badge>
        <span class="text-500">{{ feedback.createdAt | date:'shortDate' }}</span>
      </div>
      <p>{{ feedback.content }}</p>
      <div class="mt-2">
        <span *ngFor="let cat of feedback.categories" class="mr-2 text-primary">#{{ cat }}</span>
      </div>
    </p-card>
  `
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
