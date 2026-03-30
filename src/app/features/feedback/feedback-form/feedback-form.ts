import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { debounceTime, distinctUntilChanged } from 'rxjs';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TextareaModule,
    ButtonModule,
    RatingModule,
    MultiSelectModule,
    SentimentBadgeComponent,
    CardModule
  ],
  template: `
    <div class="grid">
      <div class="col-12 lg:col-8">
        <p-card header="Novo Feedback Contínuo">
          <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()" class="flex flex-column gap-4">
            <div class="flex flex-column gap-2">
              <label class="font-bold">Conteúdo do Feedback</label>
              <textarea
                pTextarea
                formControlName="content"
                rows="6"
                placeholder="Descreva o desempenho, conquistas ou pontos de atenção..."
                [autoResize]="true">
              </textarea>
            </div>

            <div class="flex flex-column gap-2">
              <label class="font-bold">Avaliação Geral (1-5)</label>
              <p-rating formControlName="score" [stars]="5"></p-rating>
            </div>

            <div class="flex flex-column gap-2">
              <label class="font-bold">Categorias</label>
              <p-multiSelect
                [options]="categories"
                formControlName="categories"
                placeholder="Selecione as categorias"
                display="chip">
              </p-multiSelect>
            </div>

            <p-button
              label="Enviar Feedback"
              icon="pi pi-send"
              [loading]="submitting"
              [disabled]="feedbackForm.invalid"
              type="submit">
            </p-button>
          </form>
        </p-card>
      </div>

      <div class="col-12 lg:col-4">
        <p-card header="Análise da IA em Tempo Real">
          <div *ngIf="sentimentPreview" class="flex flex-column gap-4">
            <div class="flex justify-content-between align-items-center">
              <span class="font-medium text-700">Sentimento Detectado:</span>
              <app-sentiment-badge [sentiment]="sentimentPreview.classification"></app-sentiment-badge>
            </div>

            <div class="p-3 bg-blue-50 border-left-3 border-blue-500 border-round-right" *ngIf="suggestions.length > 0">
              <h4 class="text-blue-800 m-0 mb-2"><i class="pi pi-lightbulb mr-2"></i> Sugestões da IA:</h4>
              <ul class="m-0 pl-3">
                <li *ngFor="let s of suggestions" class="text-blue-700 text-sm mb-1">{{s}}</li>
              </ul>
            </div>

            <div class="text-sm text-600 italic" *ngIf="!feedbackForm.value.content">
              Comece a digitar para ver a análise de sentimento e sugestões de redação da IA.
            </div>
          </div>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackFormComponent implements OnInit {
  feedbackForm: FormGroup;
  sentimentPreview?: SentimentResult;
  suggestions: string[] = [];
  submitting = false;

  categories = [
    { label: 'Habilidades Técnicas', value: 'TECHNICAL_SKILLS' },
    { label: 'Comunicação', value: 'COMMUNICATION' },
    { label: 'Pontualidade', value: 'PUNCTUALITY' },
    { label: 'Proatividade', value: 'PROACTIVITY' },
    { label: 'Trabalho em Equipe', value: 'TEAMWORK' }
  ];

  constructor(private fb: FormBuilder, private feedbackService: FeedbackService) {
    this.feedbackForm = this.fb.group({
      content: ['', [Validators.required, Validators.minLength(10)]],
      score: [5, [Validators.required]],
      categories: [[], [Validators.required]]
    });
  }

  ngOnInit() {
    this.feedbackForm.get('content')?.valueChanges.pipe(
      debounceTime(800),
      distinctUntilChanged()
    ).subscribe(content => {
      if (content && content.length > 10) {
        this.feedbackService.getSentimentPreview(content).subscribe(res => this.sentimentPreview = res);
        this.feedbackService.getWritingAssistant(content).subscribe(res => this.suggestions = res);
      } else {
        this.sentimentPreview = undefined;
        this.suggestions = [];
      }
    });
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.submitting = true;
      this.feedbackService.saveFeedback(this.feedbackForm.value).subscribe(() => {
        this.submitting = false;
        this.feedbackForm.reset({ score: 5, categories: [] });
        alert('Feedback enviado com sucesso!');
      });
    }
  }
}
