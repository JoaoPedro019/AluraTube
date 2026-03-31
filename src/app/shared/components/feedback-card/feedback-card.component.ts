import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { RatingModule } from 'primeng/rating';
import { ChipModule } from 'primeng/chip';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-card',
  standalone: true,
  imports: [CommonModule, FormsModule, CardModule, RatingModule, ChipModule, SentimentBadgeComponent],
  template: `
    <p-card [header]="'Para: ' + (feedback.targetName || 'Desconhecido')" [subheader]="(feedback.createdAt | date:'dd/MM/yyyy') || ''">
      <div class="flex flex-column gap-3">
        <div class="flex align-items-center justify-content-between">
          <p-rating [(ngModel)]="feedback.score" [readonly]="true"></p-rating>
          <app-sentiment-badge [sentiment]="feedback.sentimentAnalysis?.classification"></app-sentiment-badge>
        </div>

        <p class="m-0 text-secondary">
          {{ feedback.content }}
        </p>

        <div class="flex flex-wrap gap-2 mt-2">
          <p-chip *ngFor="let cat of feedback.categories" [label]="cat" styleClass="text-xs"></p-chip>
        </div>

        <div class="text-xs text-secondary mt-2">
          Escrito por: {{ feedback.authorName || 'Anônimo' }}
        </div>
      </div>
    </p-card>
  `
})
export class FeedbackCardComponent {
  @Input() feedback!: Feedback;
}
