import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { CardModule } from 'primeng/card';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { WritingAssistantService } from '../../../core/services/writing-assistant.service';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { SentimentResult } from '../../../core/models/sentiment.model';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    TextareaModule,
    RatingModule,
    MultiSelectModule,
    CardModule,
    ToastModule,
    SentimentBadgeComponent
  ],
  providers: [MessageService],
  template: `
    <div class="feedback-container">
      <div class="feedback-main">
        <p-card header="Novo Feedback">
          <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()">
            <div class="field mb-4">
              <label for="content" class="block font-bold mb-2">Conteúdo do Feedback</label>
              <textarea
                id="content"
                pTextarea
                formControlName="content"
                [rows]="5"
                class="w-full"
                placeholder="Descreva o desempenho do estudante..."></textarea>
            </div>

            <div class="grid">
              <div class="col-12 md:col-6 field mb-4">
                <label for="score" class="block font-bold mb-2">Nota Geral</label>
                <p-rating formControlName="score"></p-rating>
              </div>

              <div class="col-12 md:col-6 field mb-4">
                <label for="categories" class="block font-bold mb-2">Categorias</label>
                <p-multiselect
                  [options]="categories"
                  formControlName="categories"
                  placeholder="Selecione as categorias"
                  styleClass="w-full"></p-multiselect>
              </div>
            </div>

            <p-button label="Enviar Feedback" type="submit" [disabled]="feedbackForm.invalid"></p-button>
          </form>
        </p-card>
      </div>

      <div class="feedback-assistant" *ngIf="sentiment || suggestions.length > 0">
        <p-card header="Assistente de IA">
          <div *ngIf="sentiment" class="mb-4">
            <span class="font-bold block mb-2">Análise em Tempo Real:</span>
            <app-sentiment-badge [classification]="sentiment.classification"></app-sentiment-badge>
            <div class="text-sm mt-1 text-secondary">Confiança: {{sentiment.score | percent}}</div>
          </div>

          <div *ngIf="suggestions.length > 0">
            <span class="font-bold block mb-2">Sugestões de Redação:</span>
            <ul class="suggestion-list">
              <li *ngFor="let s of suggestions" class="mb-2 text-sm">{{s}}</li>
            </ul>
          </div>
        </p-card>
      </div>
    </div>

    <p-toast></p-toast>
  `,
  styles: [`
    .feedback-container {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
    }
    .suggestion-list {
      padding-left: 1rem;
      color: #6c757d;
    }
  `]
})
export class FeedbackFormComponent implements OnInit {
  feedbackForm: FormGroup;
  sentiment?: SentimentResult;
  suggestions: string[] = [];
  categories = [
    { label: 'Habilidades Técnicas', value: 'TECHNICAL_SKILLS' },
    { label: 'Comunicação', value: 'COMMUNICATION' },
    { label: 'Pontualidade', value: 'PUNCTUALITY' },
    { label: 'Proatividade', value: 'PROACTIVITY' },
    { label: 'Trabalho em Equipe', value: 'TEAMWORK' }
  ];

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private sentimentService: SentimentService,
    private assistantService: WritingAssistantService,
    private messageService: MessageService
  ) {
    this.feedbackForm = this.fb.group({
      content: ['', [Validators.required, Validators.minLength(10)]],
      score: [null, Validators.required],
      categories: [[], Validators.required]
    });
  }

  ngOnInit() {
    this.feedbackForm.get('content')?.valueChanges.pipe(
      debounceTime(800),
      distinctUntilChanged()
    ).subscribe(text => {
      if (text && text.length >= 10) {
        this.analyzeText(text);
      } else {
        this.sentiment = undefined;
        this.suggestions = [];
      }
    });
  }

  analyzeText(text: string) {
    this.sentimentService.analyzePreview(text).subscribe(res => this.sentiment = res);
    this.assistantService.getSuggestions(text).subscribe(res => this.suggestions = res);
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.feedbackService.createFeedback(this.feedbackForm.value).subscribe(() => {
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Feedback enviado com sucesso!' });
        this.feedbackForm.reset();
        this.sentiment = undefined;
        this.suggestions = [];
      });
    }
  }
}
