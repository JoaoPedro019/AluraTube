import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SentimentService } from '../../../core/services/feedback.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge.component';

@Component({
  selector: 'app-sentiment-analyzer',
  standalone: true,
  imports: [CommonModule, FormsModule, TextareaModule, ButtonModule, CardModule, SentimentBadgeComponent],
  template: `
    <div class="grid">
      <div class="col-12 md:col-6">
        <p-card header="Analisador de Sentimento">
          <div class="flex flex-column gap-3">
            <textarea pTextarea rows="10" [(ngModel)]="text" class="w-full" placeholder="Insira o texto para análise..."></textarea>
            <p-button label="Analisar" (onClick)="analyze()"></p-button>
          </div>
        </p-card>
      </div>
      <div class="col-12 md:col-6" *ngIf="result">
        <p-card header="Resultado da IA">
           <div class="flex align-items-center gap-3 mb-4">
              <span class="text-700">Classificação:</span>
              <app-sentiment-badge [sentiment]="result.classification"></app-sentiment-badge>
           </div>
           <div class="mb-4">
              <div class="text-700 mb-2">Score de Confiança:</div>
              <div class="text-2xl font-bold">{{ result.score | percent }}</div>
           </div>
           <div class="mb-4">
              <div class="text-700 mb-2">Keywords Detectadas:</div>
              <div class="flex gap-2">
                <span *ngFor="let k of result.keywords" class="p-tag">{{ k }}</span>
              </div>
           </div>
        </p-card>
      </div>
    </div>
  `
})
export class SentimentAnalyzerComponent {
  text = '';
  result?: SentimentResult;
  constructor(private sentimentService: SentimentService) {}
  analyze() {
    this.sentimentService.analyzePreview(this.text).subscribe(data => this.result = data);
  }
}
