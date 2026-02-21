import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { WritingAssistantComponent } from '../../writing-assistant/assistant-panel/assistant-panel';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TextareaModule, RatingModule, MultiSelectModule, ButtonModule, WritingAssistantComponent, SentimentBadgeComponent],
  template: `
    <div class="grid">
      <div class="col-12 md:col-8">
        <div class="card p-fluid">
          <h2>Enviar Feedback</h2>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="field">
              <label>Categorias</label>
              <p-multiSelect [options]="categories" formControlName="categories" placeholder="Selecione categorias"></p-multiSelect>
            </div>
            <div class="field">
              <label>Nota</label>
              <p-rating formControlName="score" ></p-rating>
            </div>
            <div class="field">
              <div class="flex justify-content-between align-items-center mb-1">
                <label>Seu Feedback</label>
                <app-sentiment-badge *ngIf="preview" [sentiment]="preview.classification" [label]="preview.classification"></app-sentiment-badge>
              </div>
              <textarea pTextarea formControlName="content" rows="6" placeholder="Escreva aqui..."></textarea>
            </div>
            <p-button label="Enviar Feedback" type="submit" [disabled]="form.invalid"></p-button>
          </form>
        </div>
      </div>
      <div class="col-12 md:col-4">
        <app-writing-assistant [suggestions]="preview?.suggestions || []"></app-writing-assistant>
      </div>
    </div>
  `
})
export class FeedbackFormComponent {
  form: FormGroup;
  categories = [
    { label: 'Habilidades Técnicas', value: 'TECHNICAL_SKILLS' },
    { label: 'Comunicação', value: 'COMMUNICATION' },
    { label: 'Proatividade', value: 'PROACTIVITY' }
  ];
  preview: any = null;

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private sentimentService: SentimentService
  ) {
    this.form = this.fb.group({
      categories: [[], Validators.required],
      score: [null, Validators.required],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });

    this.form.get('content')?.valueChanges.pipe(
      debounceTime(800),
      distinctUntilChanged()
    ).subscribe(text => {
      if (text.length > 10) {
        this.sentimentService.analyzePreview(text).subscribe(res => this.preview = res);
      }
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.feedbackService.createFeedback(this.form.value).subscribe(() => {
        this.form.reset();
        this.preview = null;
      });
    }
  }
}
