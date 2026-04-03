import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { AvatarModule } from 'primeng/avatar';
import { SentimentBadgeComponent } from './sentiment-badge.component';
import { Feedback } from '../../core/models/feedback.model';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, CardModule, AvatarModule, SentimentBadgeComponent],
  template: `
    <p-card [style]="{ 'margin-bottom': '1rem' }">
      <div class="flex justify-content-between mb-3">
        <div class="flex align-items-center">
          <p-avatar [label]="feedback.authorName.charAt(0)" shape="circle" class="mr-3 bg-primary-100 text-primary"></p-avatar>
          <div>
            <span class="font-bold block">{{ feedback.authorName }}</span>
            <small class="text-500">{{ feedback.createdAt | date: 'short' }}</small>
          </div>
        </div>
        <app-sentiment-badge *ngIf="feedback.sentimentAnalysis" [sentiment]="feedback.sentimentAnalysis.classification"></app-sentiment-badge>
      </div>
      <p class="m-0 text-700">{{ feedback.content }}</p>
      <div class="mt-3 flex gap-2">
        <span *ngFor="let category of feedback.categories" class="px-2 py-1 bg-gray-100 border-round text-500 text-xs">
          {{ category }}
        </span>
      </div>
    </p-card>
  `
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
