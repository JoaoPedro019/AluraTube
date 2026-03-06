import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextareaModule, RatingModule, MultiSelectModule, ButtonModule, CardModule, InputTextModule, SelectModule, SentimentBadgeComponent],
  template: `
    <div class="p-4 surface-ground min-h-full">
      <div class="mb-4">
        <h1 class="text-3xl font-bold text-900 mb-2">Enviar Feedback</h1>
        <p class="text-600 m-0">A IA analisará seu feedback em tempo real para ajudar na redação.</p>
      </div>

      <div class="grid">
        <div class="col-12 lg:col-8">
          <p-card header="Dados do Feedback">
            <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()" class="flex flex-column gap-4">
              <div class="flex flex-column gap-2">
                <label for="targetId" class="font-medium text-900">Estudante ou Empresa (ID)</label>
                <input pInputText id="targetId" formControlName="targetId" placeholder="Ex: s1, c1..." />
              </div>

              <div class="flex flex-column gap-2">
                <label for="targetType" class="font-medium text-900">Tipo de Destinatário</label>
                <p-select [options]="targetTypes" formControlName="targetType" optionLabel="label" optionValue="value" placeholder="Selecione o tipo"></p-select>
              </div>

              <div class="flex flex-column gap-2">
                <label for="categories" class="font-medium text-900">Categorias</label>
                <p-multiSelect [options]="categoriesList" formControlName="categories" placeholder="Selecione as categorias"></p-multiSelect>
              </div>

              <div class="flex flex-column gap-2">
                <label for="score" class="font-medium text-900">Avaliação (1-5)</label>
                <p-rating formControlName="score"></p-rating>
              </div>

              <div class="flex flex-column gap-2 relative">
                <label for="content" class="font-medium text-900">Conteúdo do Feedback</label>
                <textarea pTextarea id="content" formControlName="content" rows="6" placeholder="Escreva aqui seu feedback..." class="w-full"></textarea>
                <div *ngIf="isAnalyzing" class="absolute right-0 bottom-0 mb-3 mr-3 flex align-items-center gap-2 bg-white-alpha-80 p-1 border-round">
                   <i class="pi pi-spin pi-spinner text-primary"></i>
                   <span class="text-xs text-500">IA Analisando...</span>
                </div>
              </div>

              <div class="flex justify-content-end gap-2 mt-4">
                <button pButton type="button" label="Cancelar" class="p-button-text p-button-secondary" (click)="onCancel()"></button>
                <button pButton type="submit" label="Enviar Feedback" class="p-button-primary" [disabled]="feedbackForm.invalid"></button>
              </div>
            </form>
          </p-card>
        </div>

        <div class="col-12 lg:col-4">
          <p-card header="Análise IA em Tempo Real">
            <div *ngIf="sentimentPreview; else noData" class="flex flex-column gap-4">
              <div class="flex align-items-center justify-content-between border-bottom-1 border-100 pb-3">
                <span class="font-medium text-700">Sentimento Detectado:</span>
                <app-sentiment-badge [sentiment]="sentimentPreview.classification"></app-sentiment-badge>
              </div>

              <div class="border-bottom-1 border-100 pb-3">
                 <span class="block font-medium text-700 mb-2">Sugestões de Redação:</span>
                 <ul class="m-0 pl-3 text-700 text-sm list-disc">
                   <li *ngFor="let sug of sentimentPreview.suggestions" class="mb-2">{{ sug }}</li>
                   <li *ngIf="sentimentPreview.suggestions.length === 0">Texto adequado e construtivo.</li>
                 </ul>
              </div>

              <div class="pb-3">
                 <span class="block font-medium text-700 mb-2">Palavras-chave Identificadas:</span>
                 <div class="flex gap-2 flex-wrap">
                   <span *ngFor="let kw of sentimentPreview.keywords" class="text-xs px-2 py-1 bg-primary-100 text-primary-700 border-round">{{ kw }}</span>
                 </div>
              </div>

              <div class="p-3 bg-blue-50 border-round border-left-3 border-blue-500">
                <p class="text-xs text-blue-700 m-0">
                  <i class="pi pi-info-circle mr-1"></i>
                  A IA ajuda a manter feedbacks imparciais e orientados ao crescimento do estudante.
                </p>
              </div>
            </div>
            <ng-template #noData>
              <div class="flex flex-column align-items-center justify-content-center py-5 text-400">
                <i class="pi pi-comment text-4xl mb-3"></i>
                <p class="m-0 text-center">Comece a digitar para ver a análise da IA.</p>
              </div>
            </ng-template>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackFormComponent implements OnInit {
  feedbackForm: FormGroup;
  isAnalyzing = false;
  sentimentPreview?: SentimentResult;

  targetTypes = [
    { label: 'Estudante', value: 'STUDENT' },
    { label: 'Empresa', value: 'COMPANY' },
    { label: 'Supervisor', value: 'SUPERVISOR' }
  ];

  categoriesList = ['TECHNICAL_SKILLS', 'COMMUNICATION', 'PUNCTUALITY', 'PROACTIVITY', 'TEAMWORK'];

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private sentimentService: SentimentService,
    private router: Router
  ) {
    this.feedbackForm = this.fb.group({
      targetId: ['', Validators.required],
      targetType: ['STUDENT', Validators.required],
      categories: [[], Validators.required],
      score: [0, Validators.required],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    this.feedbackForm.get('content')?.valueChanges.pipe(
      debounceTime(800),
      distinctUntilChanged()
    ).subscribe(text => {
      if (text && text.length > 5) {
        this.isAnalyzing = true;
        this.sentimentService.analyzePreview(text).subscribe(res => {
          this.sentimentPreview = res;
          this.isAnalyzing = false;
        });
      } else {
        this.sentimentPreview = undefined;
      }
    });
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.feedbackService.submitFeedback(this.feedbackForm.value).subscribe(() => {
        this.router.navigate(['/feedback/list']);
      });
    }
  }

  onCancel() {
    this.router.navigate(['/feedback/list']);
  }
}
