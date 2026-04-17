import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CardModule } from 'primeng/card';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/sentiment.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { Router } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CardModule,
    TextareaModule,
    RatingModule,
    MultiSelectModule,
    ButtonModule,
    SelectModule,
    SentimentBadgeComponent
  ],
  template: `
    <h1 class="text-3xl font-bold mb-4">Novo Feedback</h1>

    <div class="grid">
      <div class="col-12 lg:col-8">
        <p-card>
          <div class="flex flex-column gap-4">
            <div class="flex flex-column gap-2">
              <label for="target" class="font-bold">Destinatário</label>
              <p-select [options]="targets" [(ngModel)]="feedback.targetId" optionLabel="label" optionValue="value" placeholder="Selecione um estudante"></p-select>
            </div>

            <div class="flex flex-column gap-2">
              <label for="score" class="font-bold">Avaliação</label>
              <p-rating [(ngModel)]="score" [stars]="5"></p-rating>
            </div>

            <div class="flex flex-column gap-2">
              <label for="categories" class="font-bold">Categorias</label>
              <p-multiSelect [options]="categories" [(ngModel)]="feedback.categories" optionLabel="label" optionValue="value" placeholder="Selecione as categorias"></p-multiSelect>
            </div>

            <div class="flex flex-column gap-2">
              <label for="content" class="font-bold">Conteúdo do Feedback</label>
              <textarea
                pTextarea
                id="content"
                [(ngModel)]="feedback.content"
                rows="8"
                (ngModelChange)="onContentChange($event)"
                placeholder="Escreva seu feedback aqui..."></textarea>
            </div>

            <div class="flex justify-content-end gap-2">
              <p-button label="Cancelar" severity="secondary" (click)="cancel()"></p-button>
              <p-button label="Enviar Feedback" (click)="submit()"></p-button>
            </div>
          </div>
        </p-card>
      </div>

      <div class="col-12 lg:col-4">
        <p-card title="Análise em Tempo Real" subTitle="IA Insights">
          <div *ngIf="sentimentPreview" class="flex flex-column gap-4">
            <div class="flex align-items-center justify-content-between">
              <span>Sentimento:</span>
              <app-sentiment-badge [classification]="sentimentPreview.classification"></app-sentiment-badge>
            </div>

            <div *ngIf="sentimentPreview.suggestions.length > 0">
              <div class="font-bold mb-2">Sugestões de Redação:</div>
              <ul class="pl-4 m-0">
                <li *ngFor="let s of sentimentPreview.suggestions" class="text-sm mb-1">{{s}}</li>
              </ul>
            </div>

            <div *ngIf="sentimentPreview.keywords.length > 0">
              <div class="font-bold mb-2">Palavras-chave:</div>
              <div class="flex flex-wrap gap-1">
                <span *ngFor="let k of sentimentPreview.keywords" class="p-1 px-2 border-round bg-primary-100 text-primary-900 text-xs">{{k}}</span>
              </div>
            </div>
          </div>
          <div *ngIf="!sentimentPreview" class="text-center text-500 py-4">
            <i class="pi pi-sparkles text-3xl mb-2"></i>
            <p>Comece a escrever para ver a análise da IA</p>
          </div>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackFormComponent {
  feedback: any = {
    targetId: null,
    targetType: 'STUDENT',
    content: '',
    categories: []
  };
  score: number = 0;

  targets = [
    { label: 'Roberto Carlos', value: 'st1' },
    { label: 'Luciana Mello', value: 'st2' }
  ];

  categories = [
    { label: 'Habilidades Técnicas', value: 'TECHNICAL_SKILLS' },
    { label: 'Comunicação', value: 'COMMUNICATION' },
    { label: 'Proatividade', value: 'PROACTIVITY' }
  ];

  sentimentPreview?: SentimentResult;
  private contentSubject = new Subject<string>();

  constructor(
    private feedbackService: FeedbackService,
    private sentimentService: SentimentService,
    private router: Router
  ) {
    this.contentSubject.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(text => {
      if (text.trim()) {
        this.sentimentService.analyzePreview(text).subscribe(res => this.sentimentPreview = res);
      } else {
        this.sentimentPreview = undefined;
      }
    });
  }

  onContentChange(text: string) {
    this.contentSubject.next(text);
  }

  submit() {
    this.feedback.score = this.score;
    this.feedbackService.createFeedback(this.feedback).subscribe(() => {
      this.router.navigate(['/feedback']);
    });
  }

  cancel() {
    this.router.navigate(['/feedback']);
  }
}
