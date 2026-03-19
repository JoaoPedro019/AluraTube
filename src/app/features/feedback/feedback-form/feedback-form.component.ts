import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { MessageModule } from 'primeng/message';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/all.models';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CardModule, TextareaModule, RatingModule, ButtonModule, TagModule, MessageModule],
  template: `
    <div class="card p-4">
      <h1 class="m-0 text-2xl mb-4">Enviar Novo Feedback</h1>
      <div class="grid">
        <div class="col-12 md:col-8">
          <p-card header="Dados do Feedback">
            <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()" class="flex flex-column gap-3">
              <div class="field">
                <label for="content" class="block font-medium mb-1">Seu Feedback</label>
                <textarea
                  pTextarea
                  id="content"
                  formControlName="content"
                  rows="5"
                  class="w-full"
                  (input)="handleContentChange()"
                  placeholder="Descreva o desempenho do estudante..."></textarea>
              </div>

              <div class="field">
                <label class="block font-medium mb-1">Avaliação Geral (Score)</label>
                <p-rating formControlName="score"></p-rating>
              </div>

              <div class="flex gap-2 justify-content-end">
                <p-button label="Cancelar" severity="secondary" type="button" icon="pi pi-times"></p-button>
                <p-button label="Enviar" type="submit" icon="pi pi-check" [disabled]="feedbackForm.invalid"></p-button>
              </div>
            </form>
          </p-card>
        </div>

        <div class="col-12 md:col-4">
          <p-card header="Análise IA em Tempo Real">
            <div *ngIf="sentimentAnalysis; else noContent">
              <div class="flex flex-column align-items-center justify-content-center p-3 mb-3 border-round surface-50">
                <span class="text-sm font-medium uppercase mb-2">Sentimento Detectado</span>
                <p-tag [value]="sentimentAnalysis.classification" [severity]="getSentimentSeverity(sentimentAnalysis.classification)" class="text-lg"></p-tag>
              </div>

              <div *ngIf="sentimentAnalysis.suggestions.length > 0">
                 <h4 class="mt-0 mb-2"><i class="pi pi-lightbulb mr-2 text-yellow-500"></i>Sugestão do Assistente</h4>
                 <div *ngFor="let suggestion of sentimentAnalysis.suggestions" class="p-2 surface-100 border-round text-sm mb-2">
                    {{suggestion}}
                 </div>
              </div>

              <div class="mt-4">
                <p-message severity="info" text="A IA está analisando seu texto para evitar vieses e melhorar a clareza."></p-message>
              </div>
            </div>
            <ng-template #noContent>
               <div class="flex flex-column align-items-center justify-content-center p-5 text-400">
                  <i class="pi pi-search-plus text-4xl mb-2"></i>
                  <p class="text-center">Comece a digitar para ver a análise da IA</p>
               </div>
            </ng-template>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackFormComponent {
  feedbackForm: FormGroup;
  sentimentAnalysis?: SentimentResult;

  constructor(
    private fb: FormBuilder,
    private sentimentService: SentimentService
  ) {
    this.feedbackForm = this.fb.group({
      content: ['', [Validators.required, Validators.minLength(10)]],
      score: [null, Validators.required]
    });
  }

  handleContentChange() {
    const content = this.feedbackForm.get('content')?.value;
    if (content && content.length > 5) {
      this.sentimentService.preview(content).subscribe(result => {
        this.sentimentAnalysis = result;
      });
    } else {
        this.sentimentAnalysis = undefined;
    }
  }

  getSentimentSeverity(sentiment?: string) {
    switch (sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'info';
      default: return 'secondary';
    }
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      console.log('Feedback enviado:', this.feedbackForm.value);
    }
  }
}
