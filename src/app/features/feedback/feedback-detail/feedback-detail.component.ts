import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-detail',
  standalone: true,
  imports: [CommonModule, SentimentBadgeComponent, RouterLink],
  template: `
    <div class="feedback-detail" *ngIf="feedback">
      <div class="header">
        <a routerLink="/feedbacks" class="back-link">← Voltar</a>
        <h1>Detalhes do Feedback</h1>
      </div>

      <div class="card">
        <div class="info-grid">
          <div class="info-item">
            <label>Destinatário</label>
            <span>{{ feedback.targetType }}: {{ feedback.targetId }}</span>
          </div>
          <div class="info-item">
            <label>Status</label>
            <span>{{ feedback.status }}</span>
          </div>
          <div class="info-item">
            <label>Score</label>
            <span>{{ feedback.score }}/5</span>
          </div>
          <div class="info-item" *ngIf="feedback.sentimentAnalysis">
            <label>Sentimento</label>
            <app-sentiment-badge [sentiment]="feedback.sentimentAnalysis.classification"></app-sentiment-badge>
          </div>
        </div>

        <div class="content-section">
          <h3>Conteúdo</h3>
          <p>{{ feedback.content }}</p>
        </div>

        <div class="analysis-section" *ngIf="feedback.sentimentAnalysis">
          <h3>Análise de IA</h3>
          <div class="keywords">
            <span class="tag" *ngFor="let kw of feedback.sentimentAnalysis.keywords">{{ kw }}</span>
          </div>
          <div class="suggestions" *ngIf="feedback.sentimentAnalysis.suggestions.length">
            <h4>Sugestões:</h4>
            <ul>
              <li *ngFor="let s of feedback.sentimentAnalysis.suggestions">{{ s }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header { margin-bottom: 2rem; }
    .back-link { text-decoration: none; color: var(--primary-color); font-weight: 500; }
    .card { background: var(--surface-card); padding: 2rem; border-radius: 8px; border: 1px solid var(--surface-border); }
    .info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
    .info-item label { display: block; font-size: 0.8rem; color: var(--text-color-secondary); margin-bottom: 0.25rem; }
    .info-item span { font-weight: 600; }
    .content-section { margin-bottom: 2rem; border-bottom: 1px solid var(--surface-border); padding-bottom: 2rem; }
    .analysis-section h3 { margin-bottom: 1rem; }
    .tag { background: var(--primary-100); color: var(--primary-700); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.8rem; margin-right: 0.5rem; }
  `]
})
export class FeedbackDetailComponent implements OnInit {
  feedback?: Feedback;

  constructor(
    private route: ActivatedRoute,
    private feedbackService: FeedbackService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.feedbackService.getFeedbackById(id).subscribe(f => this.feedback = f);
    }
  }
}
