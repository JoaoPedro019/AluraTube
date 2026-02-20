import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/sentiment.model';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink, SentimentBadgeComponent],
  template: `
    <div class="feedback-form-container">
      <div class="header">
        <a routerLink="/feedbacks" class="back-link">← Cancelar</a>
        <h1>Enviar Novo Feedback</h1>
      </div>

      <div class="form-layout">
        <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()" class="card">
          <div class="form-group">
            <label>Tipo de Alvo</label>
            <select formControlName="targetType">
              <option value="STUDENT">Estudante</option>
              <option value="COMPANY">Empresa</option>
              <option value="SUPERVISOR">Supervisor</option>
            </select>
          </div>

          <div class="form-group">
            <label>ID do Alvo</label>
            <input type="text" formControlName="targetId" placeholder="Ex: S12345">
          </div>

          <div class="form-group">
            <label>Score (1-5)</label>
            <input type="number" formControlName="score" min="1" max="5">
          </div>

          <div class="form-group">
            <label>Conteúdo do Feedback</label>
            <textarea formControlName="content" rows="6"
                      placeholder="Descreva o desempenho..."></textarea>
            <small class="hint">A IA analisará seu texto em tempo real.</small>
          </div>

          <button type="submit" [disabled]="feedbackForm.invalid || isSubmitting" class="btn-submit">
            {{ isSubmitting ? 'Enviando...' : 'Enviar Feedback' }}
          </button>
        </form>

        <div class="ai-assistant-panel" *ngIf="aiResult">
          <h3>Assistente de IA</h3>
          <div class="ai-status">
            <label>Sentimento Identificado:</label>
            <app-sentiment-badge [sentiment]="aiResult.classification"></app-sentiment-badge>
          </div>

          <div class="ai-suggestions" *ngIf="aiResult.suggestions.length">
            <label>Sugestões de Redação:</label>
            <ul>
              <li *ngFor="let s of aiResult.suggestions">{{ s }}</li>
            </ul>
          </div>

          <div class="ai-keywords">
            <label>Palavras-chave:</label>
            <div class="tag-cloud">
              <span class="tag" *ngFor="let kw of aiResult.keywords">{{ kw }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header { margin-bottom: 2rem; }
    .back-link { text-decoration: none; color: var(--text-color-secondary); margin-right: 1rem; }
    .form-layout { display: grid; grid-template-columns: 1fr 350px; gap: 2rem; align-items: start; }
    .card { background: var(--surface-card); padding: 2rem; border-radius: 8px; border: 1px solid var(--surface-border); }
    .form-group { margin-bottom: 1.5rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; }
    input, select, textarea { width: 100%; padding: 0.75rem; border: 1px solid var(--surface-border); border-radius: 4px; background: var(--surface-ground); color: var(--text-color); }
    .hint { color: var(--text-color-secondary); font-style: italic; }
    .btn-submit { background: var(--primary-color); color: white; border: none; padding: 1rem; width: 100%; border-radius: 6px; font-weight: 700; cursor: pointer; }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }

    .ai-assistant-panel { background: var(--primary-50); border: 1px solid var(--primary-200); padding: 1.5rem; border-radius: 8px; }
    .ai-assistant-panel h3 { color: var(--primary-700); margin-bottom: 1.5rem; }
    .ai-status { margin-bottom: 1.5rem; }
    .ai-suggestions ul { padding-left: 1.25rem; font-size: 0.875rem; color: var(--text-color-secondary); }
    .ai-suggestions li { margin-bottom: 0.5rem; }
    .tag-cloud { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }
    .tag { background: white; border: 1px solid var(--primary-200); padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
  `]
})
export class FeedbackFormComponent {
  feedbackForm: FormGroup;
  aiResult?: SentimentResult;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private sentimentService: SentimentService,
    private router: Router
  ) {
    this.feedbackForm = this.fb.group({
      targetType: ['STUDENT', Validators.required],
      targetId: ['', Validators.required],
      score: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });

    this.setupAISimulation();
  }

  private setupAISimulation() {
    this.feedbackForm.get('content')?.valueChanges.pipe(
      debounceTime(800),
      distinctUntilChanged(),
      switchMap(text => {
        if (text && text.length > 10) {
          return this.sentimentService.analyzeText(text);
        }
        return [];
      })
    ).subscribe(result => {
      this.aiResult = result;
    });
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.isSubmitting = true;
      this.feedbackService.createFeedback(this.feedbackForm.value).subscribe(() => {
        this.router.navigate(['/feedbacks']);
      });
    }
  }
}
