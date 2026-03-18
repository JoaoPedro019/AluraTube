import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { RatingModule } from 'primeng/rating';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextareaModule, ButtonModule, SelectModule, RatingModule, SentimentBadgeComponent],
  template: `
    <div class="card p-4 surface-card border-round shadow-2 max-w-30rem mx-auto">
      <h3>Enviar Feedback</h3>
      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="flex flex-column gap-3">
        <div class="flex flex-column gap-2">
          <label>Destinatário</label>
          <p-select [options]="targetTypes" formControlName="targetType" placeholder="Selecione" optionLabel="label" optionValue="value"></p-select>
        </div>

        <div class="flex flex-column gap-2">
          <label>Score (1-5)</label>
          <p-rating formControlName="score" [stars]="5"></p-rating>
        </div>

        <div class="flex flex-column gap-2">
          <div class="flex justify-content-between align-items-center">
            <label>Conteúdo</label>
            <app-sentiment-badge *ngIf="previewSentiment" [sentiment]="previewSentiment.classification"></app-sentiment-badge>
          </div>
          <textarea pTextarea formControlName="content" rows="5" [autoResize]="true"></textarea>
          <small *ngIf="previewSentiment" class="text-500 italic">Sugestão IA: {{ previewSentiment.suggestions[0] }}</small>
        </div>

        <p-button label="Enviar Feedback" type="submit" [disabled]="form.invalid"></p-button>
      </form>
    </div>
  `
})
export class FeedbackFormComponent {
  private fb = inject(FormBuilder);
  private feedbackService = inject(FeedbackService);
  private sentimentService = inject(SentimentService);

  targetTypes = [
    { label: 'Estudante', value: 'STUDENT' },
    { label: 'Empresa', value: 'COMPANY' },
    { label: 'Supervisor', value: 'SUPERVISOR' }
  ];

  previewSentiment: SentimentResult | null = null;

  form: FormGroup = this.fb.group({
    targetType: ['STUDENT', Validators.required],
    score: [5, Validators.required],
    content: ['', [Validators.required, Validators.minLength(10)]],
    categories: [['TECHNICAL_SKILLS']]
  });

  constructor() {
    this.form.get('content')?.valueChanges.pipe(
      debounceTime(800),
      distinctUntilChanged()
    ).subscribe(text => {
      if (text && text.length > 10) {
        this.sentimentService.analyzePreview(text).subscribe(res => this.previewSentiment = res);
      } else {
        this.previewSentiment = null;
      }
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.feedbackService.createFeedback(this.form.value as any).subscribe(() => {
        console.log('Feedback enviado');
      });
    }
  }
}
