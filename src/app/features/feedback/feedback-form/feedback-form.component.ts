import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { AutoResizeDirective } from '../../../shared/directives/auto-resize.directive';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TextareaModule,
    RatingModule,
    MultiSelectModule,
    ButtonModule,
    CardModule,
    SentimentBadgeComponent,
    AutoResizeDirective
  ],
  template: `
    <div class="p-4 flex justify-content-center">
      <p-card header="Enviar Novo Feedback" class="w-full md:w-8">
        <form [formGroup]="feedbackForm" (ngSubmit)="submit()">
          <div class="field mb-4">
            <label for="content" class="block font-bold mb-2">Seu Feedback</label>
            <textarea
              id="content"
              formControlName="content"
              pInputTextarea
              appAutoResize
              class="w-full"
              rows="5"
              placeholder="Descreva o desempenho..."></textarea>

            <div *ngIf="preview" class="mt-2 p-3 surface-100 border-round flex align-items-center justify-content-between">
               <div class="flex align-items-center gap-2">
                 <span class="text-sm font-medium text-600">Análise em tempo real:</span>
                 <app-sentiment-badge [sentiment]="preview.classification"></app-sentiment-badge>
               </div>
               <div *ngIf="preview.suggestions.length > 0" class="text-xs text-primary italic">
                  Sugestão: {{ preview.suggestions[0] }}
               </div>
            </div>
          </div>

          <div class="grid mb-4">
            <div class="col-12 md:col-6">
              <label class="block font-bold mb-2">Nota Geral</label>
              <p-rating formControlName="score" [stars]="5"></p-rating>
            </div>
            <div class="col-12 md:col-6">
              <label class="block font-bold mb-2">Categorias</label>
              <p-multiSelect
                [options]="categories"
                formControlName="categories"
                placeholder="Selecione as categorias"
                styleClass="w-full"></p-multiSelect>
            </div>
          </div>

          <div class="flex justify-content-end gap-2">
            <p-button label="Cancelar" severity="secondary" type="button"></p-button>
            <p-button label="Enviar Feedback" type="submit" [disabled]="feedbackForm.invalid"></p-button>
          </div>
        </form>
      </p-card>
    </div>
  `
})
export class FeedbackFormComponent implements OnInit {
  feedbackForm: FormGroup;
  preview?: SentimentResult;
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
    private sentimentService: SentimentService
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
      distinctUntilChanged(),
      switchMap(content => content ? this.sentimentService.analyzePreview(content) : [])
    ).subscribe(res => this.preview = res as SentimentResult);
  }

  submit() {
    if (this.feedbackForm.valid) {
      this.feedbackService.createFeedback(this.feedbackForm.value).subscribe(() => {
        this.feedbackForm.reset();
        this.preview = undefined;
        alert('Feedback enviado com sucesso!');
      });
    }
  }
}
