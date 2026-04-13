import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, RouterModule, SentimentBadgeComponent, RatingModule, FormsModule],
  template: `
    <div class="flex justify-content-between align-items-center mb-4">
      <h2>Feedbacks Recebidos</h2>
      <p-button label="Novo Feedback" icon="pi pi-plus" routerLink="new"></p-button>
    </div>

    <div class="grid">
      <div *ngFor="let fb of feedbacks" class="col-12 md:col-6 lg:col-4">
        <p-card [header]="'De: ' + fb.authorId" class="h-full">
            <div class="flex justify-content-between mb-3">
                <p-rating [(ngModel)]="fb.score" [readonly]="true" [stars]="5"></p-rating>
                <app-sentiment-badge *ngIf="fb.sentimentAnalysis" [classification]="fb.sentimentAnalysis.classification"></app-sentiment-badge>
            </div>
            <p class="line-height-3 text-700 h-4rem overflow-hidden text-overflow-ellipsis">
                {{ fb.content }}
            </p>
            <div class="flex justify-content-between align-items-center mt-3">
                <span class="text-sm text-500">{{ fb.createdAt | date }}</span>
                <p-button label="Detalhes" severity="secondary" text [routerLink]="[fb.id]"></p-button>
            </div>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }
}
