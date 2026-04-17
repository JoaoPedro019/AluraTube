import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';
import { DividerModule } from 'primeng/divider';
import { FeedbackAiService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, TagModule, ProgressBarModule, DividerModule, SentimentBadgeComponent],
  template: `
    <div *ngIf="feedback" class="fadein">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-3xl font-bold m-0">Relatório de IA - Entrevista #{{feedback.interviewId}}</h1>
          <p class="text-500">Gerado em {{feedback.generatedAt | date:'short'}}</p>
        </div>
        <div class="text-center">
          <div class="text-4xl font-bold text-primary">{{feedback.overallScore}}</div>
          <div class="text-sm font-bold uppercase">Score Geral</div>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 lg:col-4">
          <p-card title="Análise Comportamental">
            <div class="flex flex-column gap-3">
              <div>
                <div class="flex justify-content-between mb-1">
                  <span>Comunicação</span>
                  <span class="font-bold">{{feedback.analysis.communicationScore}}%</span>
                </div>
                <p-progressBar [value]="feedback.analysis.communicationScore" [showValue]="false"></p-progressBar>
              </div>
              <div>
                <div class="flex justify-content-between mb-1">
                  <span>Confiança</span>
                  <span class="font-bold">{{feedback.analysis.confidenceScore}}%</span>
                </div>
                <p-progressBar [value]="feedback.analysis.confidenceScore" [showValue]="false"></p-progressBar>
              </div>
              <div>
                <div class="flex justify-content-between mb-1">
                  <span>Clareza</span>
                  <span class="font-bold">{{feedback.analysis.clarityScore}}%</span>
                </div>
                <p-progressBar [value]="feedback.analysis.clarityScore" [showValue]="false"></p-progressBar>
              </div>
              <p-divider></p-divider>
              <div class="flex align-items-center justify-content-between">
                <span>Sentimento Predominante:</span>
                <app-sentiment-badge [classification]="feedback.analysis.sentiment"></app-sentiment-badge>
              </div>
            </div>
          </p-card>
        </div>

        <div class="col-12 lg:col-8">
          <p-card title="Insights e Recomendações">
            <div class="grid">
              <div class="col-12 md:col-6">
                <h3 class="flex align-items-center text-green-600">
                  <i class="pi pi-plus-circle mr-2"></i> Pontos Fortes
                </h3>
                <ul class="pl-4">
                  <li *ngFor="let s of feedback.strengths" class="mb-2">{{s}}</li>
                </ul>
              </div>
              <div class="col-12 md:col-6">
                <h3 class="flex align-items-center text-orange-600">
                  <i class="pi pi-exclamation-triangle mr-2"></i> Áreas de Melhoria
                </h3>
                <ul class="pl-4">
                  <li *ngFor="let i of feedback.improvementAreas" class="mb-2">{{i}}</li>
                </ul>
              </div>
            </div>
            <p-divider></p-divider>
            <h3 class="flex align-items-center text-primary">
              <i class="pi pi-lightbulb mr-2"></i> Próximos Passos
            </h3>
            <ul class="pl-4">
              <li *ngFor="let r of feedback.recommendations" class="mb-2">{{r}}</li>
            </ul>
          </p-card>
        </div>

        <div class="col-12">
          <p-card title="Transcrição da Entrevista">
            <div class="transcription-container p-3 border-round bg-surface-ground" style="max-height: 400px; overflow-y: auto;">
              <div *ngFor="let seg of feedback.transcription.segments" class="mb-3">
                <span class="font-bold mr-2" [class.text-primary]="seg.speaker === 'INTERVIEWER'">
                  {{seg.speaker === 'INTERVIEWER' ? 'Entrevistador:' : 'Candidato:'}}
                </span>
                <span class="text-sm text-500 mr-2">[{{seg.startTime}}s]</span>
                <span>{{seg.text}}</span>
              </div>
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;

  constructor(
    private route: ActivatedRoute,
    private feedbackAiService: FeedbackAiService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.feedbackAiService.getFeedbackForInterview(id).subscribe(data => this.feedback = data);
    }
  }
}
