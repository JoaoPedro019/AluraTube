import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { DividerModule } from 'primeng/divider';
import { TagModule } from 'primeng/tag';
import { SentimentService } from '../../../core/services/sentiment.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { Subject, debounceTime, distinctUntilChanged, switchMap } from 'rxjs';

@Component({
  selector: 'app-assistant-panel',
  standalone: true,
  imports: [CommonModule, FormsModule, TextareaModule, CardModule, ButtonModule, RatingModule, DividerModule, TagModule, SentimentBadgeComponent],
  template: `
    <div class="p-4 grid">
      <div class="col-12 lg:col-8">
        <p-card header="Escrever Novo Feedback">
          <div class="flex flex-column gap-4">
            <div class="flex flex-column gap-2">
              <label class="font-bold">Avaliação Geral</label>
              <p-rating [(ngModel)]="score"></p-rating>
            </div>

            <div class="flex flex-column gap-2">
              <label class="font-bold text-gray-700">Seu Feedback (Análise de IA Ativa)</label>
              <textarea
                pTextarea
                [rows]="10"
                class="w-full text-lg p-3 border-round-lg border-1 border-gray-300 focus:border-blue-500"
                placeholder="Descreva o desempenho do estudante ou empresa..."
                [(ngModel)]="content"
                (ngModelChange)="onContentChange($event)"></textarea>
            </div>

            <div class="flex justify-content-end gap-3">
                <p-button label="Salvar Rascunho" severity="secondary" icon="pi pi-save"></p-button>
                <p-button label="Enviar Feedback" severity="primary" icon="pi pi-send"></p-button>
            </div>
          </div>
        </p-card>
      </div>

      <div class="col-12 lg:col-4">
        <div class="flex flex-column gap-4 sticky top-0">
            <p-card header="Assistente de Redação" styleClass="border-left-3 border-blue-500 shadow-2">
                <div class="flex flex-column gap-4">
                    <div class="flex flex-column gap-2">
                        <span class="text-xs font-bold text-gray-500 uppercase">Análise de Sentimento</span>
                        <app-sentiment-badge *ngIf="sentiment" [sentiment]="sentiment.classification"></app-sentiment-badge>
                        <span *ngIf="!sentiment" class="text-sm italic text-secondary">Aguardando texto para análise...</span>
                    </div>

                    <p-divider></p-divider>

                    <div class="flex flex-column gap-2">
                        <span class="text-xs font-bold text-gray-500 uppercase">Sugestões da IA</span>
                        <div *ngIf="suggestions.length > 0" class="flex flex-column gap-2">
                            <div *ngFor="let s of suggestions" class="p-2 bg-blue-50 text-blue-800 text-sm border-round-lg flex gap-2">
                                <i class="pi pi-sparkles text-blue-400"></i>
                                <span>{{ s }}</span>
                            </div>
                        </div>
                        <span *ngIf="suggestions.length === 0" class="text-sm italic text-secondary">Continue escrevendo para receber sugestões.</span>
                    </div>

                    <p-divider></p-divider>

                    <div class="flex flex-column gap-2">
                        <span class="text-xs font-bold text-gray-500 uppercase">Dicas de Tom</span>
                        <div class="flex flex-wrap gap-2">
                            <p-tag value="Empático" severity="info" [rounded]="true"></p-tag>
                            <p-tag value="Profissional" severity="info" [rounded]="true"></p-tag>
                        </div>
                    </div>
                </div>
            </p-card>

            <div class="p-3 bg-blue-900 text-white border-round-xl shadow-2">
                <div class="flex align-items-center gap-3 mb-2">
                    <i class="pi pi-info-circle text-xl"></i>
                    <span class="font-bold">Privacidade & IA</span>
                </div>
                <p class="text-xs m-0 text-blue-100">
                    Sua análise de sentimento é processada localmente para garantir a segurança dos dados de estudantes e empresas.
                </p>
            </div>
        </div>
      </div>
    </div>
  `
})
export class AssistantPanelComponent {
  content: string = '';
  score: number = 0;
  sentiment?: SentimentResult;
  suggestions: string[] = [];

  private contentSubject = new Subject<string>();

  constructor(private sentimentService: SentimentService) {
    this.contentSubject.pipe(
      debounceTime(800),
      distinctUntilChanged(),
      switchMap(content => {
        if (!content) return [];
        return this.sentimentService.analyzePreview(content);
      })
    ).subscribe(result => {
      this.sentiment = Array.isArray(result) ? undefined : result;
      if (this.content.length > 0) {
        this.sentimentService.getWritingAssistantSuggestions(this.content).subscribe(s => this.suggestions = s);
      } else {
        this.suggestions = [];
      }
    });
  }

  onContentChange(value: string) {
    this.contentSubject.next(value);
  }
}
