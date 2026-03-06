import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge.component';
import { Feedback } from '../../../core/models/feedback.model';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, SentimentBadgeComponent],
  template: `
    <div class="surface-card p-4 border-round shadow-1 border-1 border-200 h-full flex flex-column">
      <div class="flex justify-content-between align-items-center mb-3">
        <div class="flex align-items-center gap-2">
          <span class="text-900 font-medium">CIEE - ID: {{ feedback.id }}</span>
          <app-sentiment-badge *ngIf="feedback.sentimentAnalysis" [sentiment]="feedback.sentimentAnalysis.classification"></app-sentiment-badge>
        </div>
        <div class="flex align-items-center gap-1">
          <i class="pi pi-star-fill text-yellow-500" *ngFor="let s of [].constructor(feedback.score)"></i>
        </div>
      </div>
      <p class="text-700 mt-0 mb-4 flex-grow-1 line-height-3 text-sm italic border-left-3 border-200 pl-3">
        "{{ feedback.content }}"
      </p>
      <div class="flex justify-content-between align-items-center mt-auto pt-3 border-top-1 border-100">
        <span class="text-xs text-500">{{ feedback.createdAt | date:'short' }}</span>
        <div class="flex gap-2">
          <span *ngFor="let cat of feedback.categories" class="text-xs px-2 py-1 bg-blue-50 text-blue-600 border-round font-medium">
            {{ cat }}
          </span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
