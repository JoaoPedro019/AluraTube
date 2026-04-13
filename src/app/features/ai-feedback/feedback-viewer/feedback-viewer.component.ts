import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { TranscriptionService } from '../../../core/services/transcription.service';
import { AIFeedback, Transcription } from '../../../core/models/ai-feedback.model';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge.component';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { ChipModule } from 'primeng/chip';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, ScoreGaugeComponent, SentimentBadgeComponent, CardModule, DividerModule, ChipModule],
  template: `
    <div *ngIf="feedback" class="grid">
      <div class="col-12">
        <h2 class="mb-4">Resultado da Entrevista (IA)</h2>
      </div>

      <!-- Metrics -->
      <div class="col-12 lg:col-4">
        <p-card header="Métricas Gerais">
          <div class="flex flex-wrap justify-content-center gap-4">
            <app-score-gauge [score]="feedback.overallScore" label="Score Geral" [size]="150"></app-score-gauge>
            <app-score-gauge [score]="feedback.analysis.communicationScore" label="Comunicação" [size]="80"></app-score-gauge>
            <app-score-gauge [score]="feedback.analysis.confidenceScore" label="Confiança" [size]="80"></app-score-gauge>
          </div>
        </p-card>
      </div>

      <!-- Analysis -->
      <div class="col-12 lg:col-8">
        <p-card header="Insights da IA">
            <div class="flex align-items-center gap-2 mb-3">
                <span class="font-bold">Sentimento Predominante:</span>
                <app-sentiment-badge [classification]="feedback.analysis.sentiment"></app-sentiment-badge>
            </div>

            <h4 class="mb-2">Pontos Fortes</h4>
            <div class="flex flex-wrap gap-2 mb-4">
                <p-chip *ngFor="let strength of feedback.strengths" [label]="strength" icon="pi pi-check-circle"></p-chip>
            </div>

            <h4 class="mb-2">Áreas de Melhoria</h4>
            <div class="flex flex-wrap gap-2 mb-4">
                <p-chip *ngFor="let area of feedback.improvementAreas" [label]="area" icon="pi pi-exclamation-triangle"></p-chip>
            </div>

            <p-divider></p-divider>

            <h4 class="mb-2">Recomendações</h4>
            <ul class="line-height-3">
                <li *ngFor="let rec of feedback.recommendations">{{ rec }}</li>
            </ul>
        </p-card>
      </div>

      <!-- Transcription -->
      <div class="col-12 mt-4">
        <p-card header="Transcrição Completa">
            <div *ngIf="transcription" class="max-h-30rem overflow-y-auto p-3 bg-gray-50 border-round">
                <div *ngFor="let segment of transcription.segments" class="mb-4">
                    <div class="flex align-items-center gap-2 mb-1">
                        <span class="font-bold text-sm" [ngClass]="segment.speaker === 'INTERVIEWER' ? 'text-primary' : 'text-green-600'">
                            {{ segment.speaker }}
                        </span>
                        <span class="text-xs text-500">{{ segment.startTime | number:'1.1-1' }}s - {{ segment.endTime | number:'1.1-1' }}s</span>
                    </div>
                    <p class="m-0 line-height-3">{{ segment.text }}</p>
                </div>
            </div>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;
  transcription?: Transcription;

  constructor(
    private route: ActivatedRoute,
    private feedbackService: FeedbackAIService,
    private transcriptionService: TranscriptionService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id') || '1';
    this.feedbackService.getAIFeedback(id).subscribe(data => this.feedback = data);
    this.transcriptionService.getTranscription(id).subscribe(data => this.transcription = data);
  }
}
