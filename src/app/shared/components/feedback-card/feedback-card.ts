import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, SentimentBadgeComponent],
  template: `
    <div class="feedback-card p-shadow-1">
      <div class="card-header">
        <span class="target-name">Para: {{ feedback.targetId }} ({{ feedback.targetType }})</span>
        <app-sentiment-badge *ngIf="feedback.sentimentAnalysis" [sentiment]="feedback.sentimentAnalysis.classification"></app-sentiment-badge>
      </div>
      <div class="card-content">
        <p class="feedback-text">{{ feedback.content }}</p>
      </div>
      <div class="card-footer">
        <span class="date">{{ feedback.createdAt | date: 'dd/MM/yyyy HH:mm' }}</span>
        <div class="categories">
          <span *ngFor="let cat of feedback.categories" class="category-chip">{{ cat }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .feedback-card {
      background: white;
      border-radius: 8px;
      padding: 1.5rem;
      margin-bottom: 1rem;
      border: 1px solid var(--surface-border);
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }
    .target-name {
      font-weight: bold;
      color: var(--text-color);
    }
    .feedback-text {
      color: var(--text-color-secondary);
      line-height: 1.5;
    }
    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1rem;
      font-size: 0.8rem;
    }
    .category-chip {
      background: #f1f1f1;
      padding: 0.2rem 0.6rem;
      border-radius: 12px;
      margin-left: 0.4rem;
      font-size: 0.7rem;
    }
  `]
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
