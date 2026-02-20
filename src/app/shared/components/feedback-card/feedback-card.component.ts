import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, SentimentBadgeComponent],
  template: `
    <div class="card feedback-card">
      <div class="feedback-header">
        <span class="target">{{ feedback.targetType }}: {{ feedback.targetId }}</span>
        <app-sentiment-badge *ngIf="feedback.sentimentAnalysis"
                            [sentiment]="feedback.sentimentAnalysis.classification">
        </app-sentiment-badge>
      </div>
      <p class="content">{{ feedback.content }}</p>
      <div class="feedback-footer">
        <span class="score">Score: {{ feedback.score }}/5</span>
        <span class="date">{{ feedback.createdAt | date:'shortDate' }}</span>
      </div>
    </div>
  `,
  styles: [`
    .feedback-card {
      background: var(--surface-card);
      border: 1px solid var(--surface-border);
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 1rem;
    }
    .feedback-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
    }
    .target { font-weight: 600; }
    .content { color: var(--text-color-secondary); margin-bottom: 1rem; }
    .feedback-footer {
      display: flex;
      justify-content: space-between;
      font-size: 0.875rem;
      opacity: 0.8;
    }
  `]
})
export class FeedbackCardComponent {
  @Input({ required: true }) feedback!: Feedback;
}
