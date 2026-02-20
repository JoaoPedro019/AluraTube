import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card/feedback-card.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, FeedbackCardComponent, RouterLink],
  template: `
    <div class="feedback-list-container">
      <div class="header">
        <h1>Feedbacks de Estudantes</h1>
        <a routerLink="/feedbacks/new" class="btn-primary">Novo Feedback</a>
      </div>

      <div class="list" *ngIf="feedbacks.length > 0; else empty">
        <app-feedback-card
          *ngFor="let f of feedbacks"
          [feedback]="f"
          [routerLink]="['/feedbacks', f.id]"
          class="clickable-card">
        </app-feedback-card>
      </div>

      <ng-template #empty>
        <div class="empty-state">
          <p>Nenhum feedback encontrado.</p>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    .btn-primary {
      background: var(--primary-color);
      color: white;
      padding: 0.75rem 1.5rem;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 600;
    }
    .clickable-card {
      cursor: pointer;
      display: block;
      transition: transform 0.2s;
    }
    .clickable-card:hover {
      transform: translateY(-2px);
    }
    .empty-state {
      text-align: center;
      padding: 3rem;
      background: var(--surface-card);
      border-radius: 8px;
    }
  `]
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(f => this.feedbacks = f);
  }
}
