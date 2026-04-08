import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FeedbackService } from '../../../core/services/feedback.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { Card } from 'primeng/card';
import { Select } from 'primeng/select';
import { Textarea } from 'primeng/textarea';
import { Rating } from 'primeng/rating';
import { MultiSelect } from 'primeng/multiselect';
import { ButtonModule } from 'primeng/button';
import { MessageModule } from 'primeng/message';
import { Subject } from 'rxjs';
import { debounceTime, switchMap } from 'rxjs/operators';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { AutoFocusDirective } from '../../../shared/directives/auto-focus.directive';
import { AutoResizeDirective } from '../../../shared/directives/auto-resize.directive';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Card,
    Select,
    Textarea,
    Rating,
    MultiSelect,
    ButtonModule,
    MessageModule,
    SentimentBadgeComponent,
    AutoFocusDirective,
    AutoResizeDirective
  ],
  template: `
    <div class="grid justify-content-center">
      <div class="col-12 lg:col-8">
        <p-card header="Registrar Novo Feedback">
          <div class="p-fluid">
            <div class="field mb-4">
              <label for="target" class="block font-bold mb-2">Para quem é o feedback?</label>
              <p-select [options]="targets" [(ngModel)]="feedback.targetId" optionLabel="name" optionValue="id" placeholder="Selecione o estudante"></p-select>
            </div>

            <div class="field mb-4">
              <label for="score" class="block font-bold mb-2">Nota Geral</label>
              <p-rating [(ngModel)]="feedback.score" [stars]="5"></p-rating>
            </div>

            <div class="field mb-4">
              <label for="categories" class="block font-bold mb-2">Categorias</label>
              <p-multiselect [options]="categories" [(ngModel)]="feedback.categories" placeholder="Selecione as categorias"></p-multiselect>
            </div>

            <div class="field mb-4">
              <label for="content" class="block font-bold mb-2">Conteúdo do Feedback</label>
              <div class="relative">
                <textarea
                  pTextarea
                  [(ngModel)]="feedback.content"
                  (ngModelChange)="onContentChange($event)"
                  rows="5"
                  appAutoFocus
                  appAutoResize
                  placeholder="Descreva o desempenho do estudante..."
                  class="w-full"></textarea>

                <!-- AI Preview Overlay -->
                <div *ngIf="sentimentPreview" class="mt-2 flex align-items-center gap-2">
                   <span class="text-sm font-medium">Análise em tempo real:</span>
                   <app-sentiment-badge [sentiment]="sentimentPreview.classification"></app-sentiment-badge>
                </div>
              </div>
            </div>

            <div *ngIf="sentimentPreview?.suggestions?.length" class="field mb-4">
               <div class="p-3 border-round bg-blue-50 border-1 border-blue-200">
                  <span class="font-bold text-blue-700 flex align-items-center mb-2">
                    <i class="pi pi-info-circle mr-2"></i> Sugestões do Assistente de IA:
                  </span>
                  <ul class="m-0 pl-4">
                    <li *ngFor="let s of sentimentPreview?.suggestions" class="text-sm text-blue-800">{{ s }}</li>
                  </ul>
               </div>
            </div>

            <div class="flex justify-content-end gap-2">
              <button pButton label="Salvar Rascunho" class="p-button-secondary p-button-outlined"></button>
              <button pButton label="Enviar Feedback" (click)="submit()"></button>
            </div>
          </div>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackFormComponent {
  feedback: any = {
    targetId: null,
    score: 0,
    categories: [],
    content: ''
  };

  targets = [
    { id: 's1', name: 'João Silva' },
    { id: 's2', name: 'Maria Santos' },
    { id: 's3', name: 'Pedro Souza' }
  ];

  categories = [
    { label: 'Habilidades Técnicas', value: 'TECHNICAL_SKILLS' },
    { label: 'Comunicação', value: 'COMMUNICATION' },
    { label: 'Pontualidade', value: 'PUNCTUALITY' },
    { label: 'Proatividade', value: 'PROACTIVITY' },
    { label: 'Trabalho em Equipe', value: 'TEAMWORK' }
  ];

  sentimentPreview: SentimentResult | null = null;
  private contentSubject = new Subject<string>();

  constructor(private feedbackService: FeedbackService) {
    this.contentSubject.pipe(
      debounceTime(800),
      switchMap(content => content ? this.feedbackService.getSentimentPreview(content) : [])
    ).subscribe(result => {
      this.sentimentPreview = result;
    });
  }

  onContentChange(content: string) {
    this.contentSubject.next(content);
  }

  submit() {
    this.feedbackService.submitFeedback(this.feedback).subscribe(() => {
      alert('Feedback enviado com sucesso!');
      this.feedback = { targetId: null, score: 0, categories: [], content: '' };
      this.sentimentPreview = null;
    });
  }
}
