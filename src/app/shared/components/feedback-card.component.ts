import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Feedback } from '../../core/models/feedback.model';
import { SentimentBadgeComponent } from './sentiment-badge.component';
import { CardModule } from 'primeng/card';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, CardModule, RatingModule, FormsModule, SentimentBadgeComponent],
  template: `
    <p-card [header]="'Feedback #' + feedback.id" class="mb-3">
      <div class="flex justify-content-between mb-2">
        <app-sentiment-badge *ngIf="feedback.sentimentAnalysis" [sentiment]="feedback.sentimentAnalysis.classification"></app-sentiment-badge>
        <p-rating [(ngModel)]="feedback.score" [readonly]="true" [stars]="5"></p-rating>
      </div>
      <p>{{ feedback.content }}</p>
      <div class="mt-2">
        <span *ngFor="let cat of feedback.categories" class="p-tag p-tag-info mr-1">{{ cat }}</span>
      </div>
    </p-card>
  `
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
