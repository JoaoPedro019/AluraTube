import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { RatingModule } from 'primeng/rating';
import { SentimentService } from '../../../core/services/sentiment.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Router } from '@angular/router';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { debounceTime, Subject } from 'rxjs';
import { SentimentResult } from '../../../core/models/sentiment.model';
import { Feedback } from '../../../core/models/feedback.model';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule, TextareaModule, ButtonModule, SelectModule, RatingModule, SentimentBadgeComponent],
  template: `
    <div class="card p-4 surface-card border-round shadow-1 max-w-40rem mx-auto">
      <h2 class="mb-4">Enviar Feedback</h2>

      <div class="flex flex-column gap-3">
        <div class="flex flex-column gap-2">
          <label class="font-medium">Para</label>
          <p-select [options]="targets" [(ngModel)]="feedback.targetId" placeholder="Selecione o destinatário"></p-select>
        </div>

        <div class="flex flex-column gap-2">
          <label class="font-medium">Score (1-5)</label>
          <p-rating [(ngModel)]="feedback.score"></p-rating>
        </div>

        <div class="flex flex-column gap-2">
            <div class="flex justify-content-between align-items-center">
                <label class="font-medium">Seu Feedback</label>
                <app-sentiment-badge *ngIf="previewSentiment"
                    [classification]="previewSentiment.classification"
                    [label]="'Análise em tempo real'">
                </app-sentiment-badge>
            </div>
          <textarea pTextarea [(ngModel)]="feedback.content" rows="5" (ngModelChange)="onContentChange($event)" placeholder="Descreva o desempenho..."></textarea>

          <div *ngIf="previewSentiment?.suggestions?.length" class="bg-blue-50 p-2 border-round mt-2">
            <span class="text-xs font-bold text-blue-700">Sugestão do Assistente:</span>
            <p class="m-0 text-sm text-blue-800">{{ previewSentiment?.suggestions?.[0] }}</p>
          </div>
        </div>

        <div class="flex justify-content-end gap-2 mt-3">
          <p-button label="Voltar" severity="secondary" (click)="cancel()"></p-button>
          <p-button label="Enviar Feedback" icon="pi pi-send" (click)="save()"></p-button>
        </div>
      </div>
    </div>
  `
})
export class FeedbackFormComponent {
  feedback: Partial<Feedback> = {
    targetId: '',
    score: 0,
    content: '',
    categories: ['TECHNICAL_SKILLS']
  };

  targets = [
    { label: 'João Silva (Estudante)', value: 's1' },
    { label: 'Empresa ABC (Empresa)', value: 'c1' }
  ];

  previewSentiment?: SentimentResult;
  private contentSubject = new Subject<string>();

  constructor(
    private sentimentService: SentimentService,
    private feedbackService: FeedbackService,
    private router: Router
  ) {
    this.contentSubject.pipe(debounceTime(800)).subscribe(content => {
        this.sentimentService.analyzePreview(content).subscribe(res => {
            this.previewSentiment = res;
        });
    });
  }

  onContentChange(content: string) {
    this.contentSubject.next(content);
  }

  save() {
    this.feedbackService.createFeedback(this.feedback).subscribe(() => {
        this.router.navigate(['/feedback']);
    });
  }

  cancel() {
    this.router.navigate(['/feedback']);
  }
}
