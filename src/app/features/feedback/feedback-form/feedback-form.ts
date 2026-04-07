import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CardModule } from 'primeng/card';
import { SelectModule } from 'primeng/select';
import { RatingModule } from 'primeng/rating';
import { TextareaModule } from 'primeng/textarea';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { debounceTime, switchMap, filter } from 'rxjs/operators';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge';
import { SentimentResult } from '../../../core/models/feedback.model';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CardModule, SelectModule, RatingModule, TextareaModule, MultiSelectModule, ButtonModule, RouterLink, SentimentBadgeComponent],
  template: `
    <div class="flex justify-content-center p-4">
      <div class="grid w-full lg:w-10">
        <div class="col-12 lg:col-8">
          <p-card header="Registrar Feedback">
            <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()" class="flex flex-column gap-4">
              <div class="flex flex-column gap-2">
                <label for="targetType">Destinatário</label>
                <p-select [options]="targetOptions" formControlName="targetType" optionLabel="label" optionValue="value" inputId="targetType" />
              </div>
              <div class="flex flex-column gap-2">
                <label for="categories">Categorias</label>
                <p-multiselect [options]="categoryOptions" formControlName="categories" inputId="categories" />
              </div>
              <div class="flex flex-column gap-2">
                <label for="score">Nota</label>
                <p-rating formControlName="score" />
              </div>
              <div class="flex flex-column gap-2">
                <label for="content">Conteúdo</label>
                <textarea pTextarea formControlName="content" id="content" rows="6" [autoResize]="true"></textarea>
              </div>
              <div class="flex justify-content-end gap-2 mt-4">
                <p-button label="Cancelar" [text]="true" severity="secondary" routerLink="/feedbacks" />
                <p-button label="Enviar" icon="pi pi-send" type="submit" [disabled]="feedbackForm.invalid" [loading]="loading" />
              </div>
            </form>
          </p-card>
        </div>
        <div class="col-12 lg:col-4">
          <p-card header="Assistente de IA" class="h-full">
            <div *ngIf="sentimentPreview" class="mb-4">
              <h4 class="m-0 mb-2">Análise de Sentimento</h4>
              <app-sentiment-badge [sentiment]="sentimentPreview.classification" />
              <p class="text-600 text-sm mt-2">Score: {{ sentimentPreview.score | percent }}</p>
            </div>
            <div *ngIf="suggestions.length > 0">
              <h4 class="m-0 mb-2">Sugestões de Redação</h4>
              <ul class="text-sm p-0 m-0 ml-3 text-700">
                <li *ngFor="let s of suggestions" class="mb-2">{{ s }}</li>
              </ul>
            </div>
            <div *ngIf="!sentimentPreview && suggestions.length === 0" class="text-600 text-center py-5">
              Comece a escrever para receber sugestões em tempo real.
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackFormComponent {
  feedbackForm: FormGroup;
  loading = false;
  sentimentPreview?: SentimentResult;
  suggestions: string[] = [];

  targetOptions = [
    { label: 'Estudante', value: 'STUDENT' },
    { label: 'Empresa', value: 'COMPANY' },
    { label: 'Supervisor', value: 'SUPERVISOR' }
  ];

  categoryOptions = ['TECHNICAL_SKILLS', 'COMMUNICATION', 'PUNCTUALITY', 'PROACTIVITY', 'TEAMWORK'];

  constructor(private fb: FormBuilder, private feedbackService: FeedbackService, private sentimentService: SentimentService, private router: Router) {
    this.feedbackForm = this.fb.group({
      targetType: ['STUDENT', Validators.required],
      categories: [[], Validators.required],
      score: [5, Validators.required],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });

    // Real-time AI preview
    this.feedbackForm.get('content')?.valueChanges.pipe(
      debounceTime(800),
      filter(val => val && val.length > 10),
      switchMap(val => {
        this.sentimentService.getWritingAssistantSuggestions(val).subscribe(s => this.suggestions = s);
        return this.sentimentService.getSentimentPreview(val);
      })
    ).subscribe(res => {
      this.sentimentPreview = res;
    });
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.loading = true;
      this.feedbackService.createFeedback(this.feedbackForm.value).subscribe(() => {
        this.loading = false;
        this.router.navigate(['/feedbacks']);
      });
    }
  }
}
