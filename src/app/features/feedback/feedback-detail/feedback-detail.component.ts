import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { CardModule } from 'primeng/card';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-feedback-detail',
  standalone: true,
  imports: [CommonModule, CardModule, SentimentBadgeComponent, RatingModule, FormsModule, ChipModule, DividerModule],
  template: `
    <div *ngIf="feedback" class="card max-w-40rem mx-auto">
        <p-card [header]="'Feedback de ' + feedback.authorId">
            <div class="flex flex-column gap-4">
                <div class="flex justify-content-between align-items-center">
                    <p-rating [(ngModel)]="feedback.score" [readonly]="true" [stars]="5"></p-rating>
                    <span class="text-500">{{ feedback.createdAt | date:'medium' }}</span>
                </div>

                <div>
                    <h4 class="m-0 mb-2">Conteúdo</h4>
                    <p class="line-height-3 text-700 border-left-3 border-primary pl-3">
                        {{ feedback.content }}
                    </p>
                </div>

                <div *ngIf="feedback.sentimentAnalysis">
                    <h4 class="m-0 mb-2">Análise de Sentimento</h4>
                    <div class="flex align-items-center gap-3">
                        <app-sentiment-badge [classification]="feedback.sentimentAnalysis.classification"></app-sentiment-badge>
                        <span class="text-sm font-medium">Confiança: {{ feedback.sentimentAnalysis.score | percent }}</span>
                    </div>
                </div>

                <div *ngIf="feedback.categories.length">
                    <h4 class="m-0 mb-2">Categorias</h4>
                    <div class="flex flex-wrap gap-2">
                        <p-chip *ngFor="let cat of feedback.categories" [label]="cat"></p-chip>
                    </div>
                </div>
            </div>
        </p-card>
    </div>
  `
})
export class FeedbackDetailComponent implements OnInit {
  feedback?: Feedback;

  constructor(private route: ActivatedRoute, private feedbackService: FeedbackService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.feedbackService.getFeedback(id).subscribe(data => this.feedback = data);
  }
}
