import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { DividerModule } from 'primeng/divider';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge.component';
import { AutoResizeDirective } from '../../../shared/directives/auto-resize.directive';
import { SentimentResult } from '../../../core/models/sentiment.model';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [
    CommonModule, FormsModule, CardModule, TextareaModule,
    RatingModule, MultiSelectModule, ButtonModule, MessageModule,
    DividerModule, SentimentBadgeComponent, AutoResizeDirective
  ],
  template: `
    <div class="flex justify-content-center">
      <div class="w-full lg:w-8">
        <p-card title="Novo Feedback">
          <div class="grid p-fluid">
            <div class="col-12 mb-3">
              <label class="block font-bold mb-2">Destinatário (ID)</label>
              <input pInputText type="text" [(ngModel)]="feedback.targetId" placeholder="Ex: s123" class="w-full p-inputtext p-component" />
            </div>

            <div class="col-12 md:col-6 mb-3">
              <label class="block font-bold mb-2">Score de Desempenho</label>
              <p-rating [(ngModel)]="feedback.score" [stars]="5"></p-rating>
            </div>

            <div class="col-12 md:col-6 mb-3">
              <label class="block font-bold mb-2">Categorias</label>
              <p-multiselect [options]="categories" [(ngModel)]="feedback.categories" placeholder="Selecione as categorias"></p-multiselect>
            </div>

            <div class="col-12 mb-3">
              <div class="flex justify-content-between align-items-center mb-2">
                <label class="font-bold">Conteúdo do Feedback</label>
                <div *ngIf="sentimentPreview" class="flex align-items-center gap-2">
                   <small class="text-500 italic">Análise de IA:</small>
                   <app-sentiment-badge [classification]="sentimentPreview.classification"></app-sentiment-badge>
                </div>
              </div>
              <textarea
                pTextarea
                [(ngModel)]="feedback.content"
                (ngModelChange)="onContentChange()"
                rows="5"
                appAutoResize
                placeholder="Descreva detalhadamente o feedback..."
                class="w-full">
              </textarea>
            </div>

            <div *ngIf="sentimentPreview && sentimentPreview.suggestions.length" class="col-12 mb-3">
               <div class="p-3 surface-100 border-round">
                  <div class="flex align-items-center mb-2 text-primary font-bold">
                     <i class="pi pi-sparkles mr-2"></i>
                     <span>Sugestões do Assistente de Redação</span>
                  </div>
                  <ul class="m-0 pl-4">
                     <li *ngFor="let sug of sentimentPreview.suggestions" class="text-700 mb-1">{{ sug }}</li>
                  </ul>
               </div>
            </div>

            <div class="col-12 flex justify-content-end gap-2 mt-4">
              <p-button label="Cancelar" icon="pi pi-times" [text]="true" severity="secondary" (onClick)="cancel()"></p-button>
              <p-button label="Enviar Feedback" icon="pi pi-send" [loading]="submitting" (onClick)="submit()"></p-button>
            </div>
          </div>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackFormComponent {
  feedback: any = {
    targetId: '',
    score: 0,
    categories: [],
    content: '',
    targetType: 'STUDENT'
  };

  categories = [
    { label: 'Habilidades Técnicas', value: 'TECHNICAL_SKILLS' },
    { label: 'Comunicação', value: 'COMMUNICATION' },
    { label: 'Pontualidade', value: 'PUNCTUALITY' },
    { label: 'Proatividade', value: 'PROACTIVITY' },
    { label: 'Trabalho em Equipe', value: 'TEAMWORK' }
  ];

  sentimentPreview?: SentimentResult;
  submitting = false;
  private contentSubject = new Subject<string>();

  constructor(private feedbackService: FeedbackService, private router: Router) {
    this.contentSubject.pipe(debounceTime(800)).subscribe(content => {
      if (content.length > 10) {
        this.feedbackService.getSentimentPreview(content).subscribe(res => {
          this.sentimentPreview = res;
        });
      } else {
        this.sentimentPreview = undefined;
      }
    });
  }

  onContentChange() {
    this.contentSubject.next(this.feedback.content);
  }

  submit() {
    this.submitting = true;
    this.feedbackService.createFeedback(this.feedback).subscribe(() => {
      this.submitting = false;
      this.router.navigate(['/feedback']);
    });
  }

  cancel() {
    this.router.navigate(['/feedback']);
  }
}
