import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/sentiment.model';
import { CardModule } from 'primeng/card';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge';
import { debounceTime, switchMap, filter } from 'rxjs/operators';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, CardModule, TextareaModule, ButtonModule, RatingModule, MultiSelectModule, SentimentBadgeComponent, ToastModule],
  providers: [MessageService],
  template: `
    <div class="card p-4">
      <p-toast></p-toast>
      <div class="grid">
        <div class="col-12 lg:col-8">
          <h2>Enviar Feedback Contínuo</h2>
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="field mb-4">
              <label for="target" class="block mb-2 font-bold">Destinatário (Estudante/Empresa)</label>
              <input pInputText id="target" formControlName="targetId" class="w-full p-2 border-1 surface-border border-round" />
            </div>

            <div class="field mb-4">
              <label for="score" class="block mb-2 font-bold">Nota (1-5)</label>
              <p-rating formControlName="score" class="block"></p-rating>
            </div>

            <div class="field mb-4">
              <label for="categories" class="block mb-2 font-bold">Categorias</label>
              <p-multiSelect [options]="categories" formControlName="categories" class="w-full"></p-multiSelect>
            </div>

            <div class="field mb-4">
              <label for="content" class="block mb-2 font-bold">Conteúdo do Feedback</label>
              <textarea pTextarea id="content" formControlName="content" rows="6" class="w-full"></textarea>
            </div>

            <p-button type="submit" label="Enviar Feedback" [disabled]="form.invalid || loading" icon="pi pi-send"></p-button>
          </form>
        </div>

        <div class="col-12 lg:col-4">
          <div class="ai-assistant p-3 border-round surface-hover h-full">
            <h3 class="mt-0"><i class="pi pi-sparkles text-primary"></i> Assistente de IA</h3>
            <div *ngIf="sentiment" class="mb-4">
              <div class="mb-2">Análise em tempo real:</div>
              <app-sentiment-badge [classification]="sentiment.classification"></app-sentiment-badge>
              <div class="mt-2 text-sm">Confiança: {{ sentiment.score | percent }}</div>
            </div>

            <div *ngIf="sentiment && sentiment.suggestions && sentiment.suggestions.length" class="suggestions mt-4">
              <div class="font-bold mb-2">Sugestões de melhoria:</div>
              <ul class="list-none p-0 text-sm">
                <li *ngFor="let s of sentiment.suggestions" class="mb-2 p-2 bg-blue-50 border-round">
                    <i class="pi pi-info-circle mr-1 text-blue-500"></i> {{ s }}
                </li>
              </ul>
            </div>

            <div *ngIf="!sentiment" class="text-secondary text-sm">
                Comece a digitar para receber insights da IA sobre o tom e clareza do seu feedback.
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .ai-assistant { border: 1px dashed var(--primary-color); }
    :host ::ng-deep .p-rating .p-rating-icon { font-size: 1.5rem; }
  `]
})
export class FeedbackFormComponent implements OnInit {
  form: FormGroup;
  loading = false;
  sentiment?: SentimentResult;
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
    private messageService: MessageService
  ) {
    this.form = this.fb.group({
      targetId: ['', Validators.required],
      score: [5, Validators.required],
      categories: [[], Validators.required],
      content: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  ngOnInit() {
    this.form.get('content')?.valueChanges.pipe(
      debounceTime(800),
      filter(val => val && val.length > 20),
      switchMap(val => this.sentimentService.analyzeSentiment(val))
    ).subscribe(res => {
      this.sentiment = res;
    });
  }

  onSubmit() {
    if(this.form.valid) {
        this.loading = true;
        this.feedbackService.saveFeedback(this.form.value).subscribe(() => {
            this.loading = false;
            this.messageService.add({severity:'success', summary:'Sucesso', detail:'Feedback enviado e analisado!'});
            this.form.reset({score: 5});
            this.sentiment = undefined;
        });
    }
  }
}
