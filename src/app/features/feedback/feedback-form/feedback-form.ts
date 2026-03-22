import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, SentimentBadgeComponent, ButtonModule, TextareaModule, SelectModule, RatingModule, MultiSelectModule, CardModule],
  template: `
    <div class="card p-fluid">
      <h2 class="mb-4">Enviar Feedback</h2>

      <div class="grid">
        <div class="col-12 lg:col-8">
          <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()">
            <div class="field">
              <label for="targetType">Tipo de Destinatário</label>
              <p-select id="targetType" formControlName="targetType" [options]="targetTypes" placeholder="Selecione o tipo"></p-select>
            </div>

            <div class="field">
              <label for="targetId">Destinatário (ID ou Nome)</label>
              <input id="targetId" pInputText formControlName="targetId" placeholder="Ex: s123 ou Carlos Oliveira" />
            </div>

            <div class="field">
              <label for="score">Nota de Avaliação</label>
              <p-rating formControlName="score" [stars]="5"></p-rating>
            </div>

            <div class="field">
              <label for="categories">Categorias</label>
              <p-multiSelect id="categories" formControlName="categories" [options]="categoryOptions" placeholder="Selecione as competências"></p-multiSelect>
            </div>

            <div class="field">
              <label for="content">Feedback Detalhado</label>
              <textarea id="content" pTextarea formControlName="content" rows="6" placeholder="Escreva aqui seu feedback..." [autoResize]="true"></textarea>
            </div>

            <div class="flex gap-2">
              <button pButton label="Enviar Feedback" icon="pi pi-send" class="w-auto" type="submit" [disabled]="feedbackForm.invalid"></button>
              <button pButton label="Cancelar" icon="pi pi-times" class="p-button-secondary w-auto" type="button" [routerLink]="['/feedbacks']"></button>
            </div>
          </form>
        </div>

        <div class="col-12 lg:col-4">
          <p-card header="Assistente de Redação IA" class="h-full">
            <div *ngIf="sentimentPreview" class="sentiment-preview">
                <div class="flex align-items-center gap-2 mb-3">
                    <span>Sentimento detectado:</span>
                    <app-sentiment-badge [sentiment]="sentimentPreview.classification"></app-sentiment-badge>
                </div>
                <div class="keywords mb-3">
                    <span class="font-bold block mb-1">Palavras-chave:</span>
                    <div class="flex flex-wrap gap-1">
                        <span *ngFor="let kw of sentimentPreview.keywords" class="kw-tag">{{ kw }}</span>
                    </div>
                </div>
                <div class="suggestions" *ngIf="sentimentPreview.suggestions.length > 0">
                    <span class="font-bold block mb-1">Sugestões de melhoria:</span>
                    <ul class="suggestion-list">
                        <li *ngFor="let sug of sentimentPreview.suggestions">{{ sug }}</li>
                    </ul>
                </div>
            </div>
            <div *ngIf="!sentimentPreview" class="flex flex-column align-items-center justify-content-center text-secondary h-full py-4">
                <i class="pi pi-sparkles text-4xl mb-2"></i>
                <p class="text-center">Comece a digitar seu feedback para receber insights da IA em tempo real.</p>
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .field { margin-bottom: 1.5rem; }
    .sentiment-preview { padding: 1rem; border-radius: 8px; background: #f8fafc; }
    .kw-tag { background: #e2e8f0; color: #475569; padding: 0.1rem 0.5rem; border-radius: 4px; font-size: 0.75rem; }
    .suggestion-list { padding-left: 1.2rem; margin: 0; font-size: 0.85rem; color: #64748b; }
    .suggestion-list li { margin-bottom: 0.5rem; }
  `]
})
export class FeedbackFormComponent {
  feedbackForm: FormGroup;
  sentimentPreview: SentimentResult | null = null;

  targetTypes = [
    { label: 'Estudante', value: 'STUDENT' },
    { label: 'Empresa', value: 'COMPANY' },
    { label: 'Supervisor', value: 'SUPERVISOR' }
  ];

  categoryOptions = [
    { label: 'Habilidades Técnicas', value: 'TECHNICAL_SKILLS' },
    { label: 'Comunicação', value: 'COMMUNICATION' },
    { label: 'Pontualidade', value: 'PUNCTUALITY' },
    { label: 'Proatividade', value: 'PROACTIVITY' },
    { label: 'Trabalho em Equipe', value: 'TEAMWORK' }
  ];

  constructor(private fb: FormBuilder, private feedbackService: FeedbackService, private router: Router) {
    this.feedbackForm = this.fb.group({
      targetType: ['STUDENT', Validators.required],
      targetId: ['', Validators.required],
      score: [5, Validators.required],
      categories: [[], Validators.required],
      content: ['', [Validators.required, Validators.minLength(20)]]
    });

    this.feedbackForm.get('content')?.valueChanges.pipe(
      debounceTime(800),
      distinctUntilChanged()
    ).subscribe(content => {
      if (content && content.length > 10) {
        this.feedbackService.getSentimentPreview(content).subscribe(res => this.sentimentPreview = res);
      } else {
        this.sentimentPreview = null;
      }
    });
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.feedbackService.createFeedback({
        ...this.feedbackForm.value,
        authorId: 'me',
        sentimentAnalysis: this.sentimentPreview || undefined
      }).subscribe(() => {
        this.router.navigate(['/feedbacks']);
      });
    }
  }
}
