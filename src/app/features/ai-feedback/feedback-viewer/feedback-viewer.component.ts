import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge.component';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, RouterLink, ScoreGaugeComponent, SentimentBadgeComponent],
  template: `
    <div class="feedback-viewer-container" *ngIf="feedback">
      <div class="header">
        <a routerLink="/interviews" class="back-link">← Voltar</a>
        <h1>Feedback de IA da Entrevista</h1>
        <button (click)="downloadPDF()" class="btn-download">Download PDF</button>
      </div>

      <div class="dashboard-grid">
        <div class="card summary-card">
          <h3>Resultado Geral</h3>
          <div class="score-display">
            <span class="score-value">{{ feedback.overallScore }}</span>
            <span class="score-max">/100</span>
          </div>
          <app-sentiment-badge [sentiment]="feedback.analysis.sentiment"></app-sentiment-badge>
        </div>

        <div class="card scores-card">
          <h3>Habilidades Analisadas</h3>
          <app-score-gauge [score]="feedback.analysis.communicationScore" label="Comunicação"></app-score-gauge>
          <app-score-gauge [score]="feedback.analysis.technicalKnowledgeScore" label="Conhecimento Técnico"></app-score-gauge>
          <app-score-gauge [score]="feedback.analysis.confidenceScore" label="Confiança"></app-score-gauge>
          <app-score-gauge [score]="feedback.analysis.clarityScore" label="Clareza"></app-score-gauge>
        </div>
      </div>

      <div class="details-grid">
        <div class="card">
          <h3 class="strengths">Pontos Fortes</h3>
          <ul>
            <li *ngFor="let s of feedback.strengths">{{ s }}</li>
          </ul>
        </div>
        <div class="card">
          <h3 class="improvements">Áreas de Melhoria</h3>
          <ul>
            <li *ngFor="let i of feedback.improvementAreas">{{ i }}</li>
          </ul>
        </div>
      </div>

      <div class="card transcription-preview">
        <h3>Transcrição</h3>
        <div class="transcription-text">
          <p>{{ feedback.transcription.fullText }}</p>
          <a [routerLink]="['/ai-feedback', feedback.interviewId, 'transcription']" class="view-full">Ver Transcrição Completa</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
    .back-link { text-decoration: none; color: var(--text-color-secondary); }
    .btn-download { background: var(--primary-color); color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 6px; cursor: pointer; font-weight: 600; }

    .dashboard-grid { display: grid; grid-template-columns: 1fr 2fr; gap: 1.5rem; margin-bottom: 1.5rem; }
    .card { background: var(--surface-card); padding: 1.5rem; border-radius: 8px; border: 1px solid var(--surface-border); }
    .summary-card { text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; }
    .score-display { margin: 1rem 0; }
    .score-value { font-size: 3rem; font-weight: 800; color: var(--primary-color); }
    .score-max { font-size: 1.2rem; color: var(--text-color-secondary); }

    .details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem; }
    .strengths { color: #4caf50; }
    .improvements { color: #f44336; }
    ul { padding-left: 1.25rem; margin-top: 1rem; }
    li { margin-bottom: 0.5rem; }

    .transcription-preview h3 { margin-bottom: 1rem; }
    .transcription-text p { color: var(--text-color-secondary); line-height: 1.6; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
    .view-full { display: inline-block; margin-top: 1rem; color: var(--primary-color); text-decoration: none; font-weight: 600; }
  `]
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;

  constructor(
    private route: ActivatedRoute,
    private aiService: FeedbackAIService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.aiService.getFeedback(id).subscribe(data => this.feedback = data);
    }
  }

  downloadPDF() {
    if (this.feedback) {
      this.aiService.generatePDF(this.feedback.interviewId).subscribe(url => {
        window.open(url, '_blank');
      });
    }
  }
}
