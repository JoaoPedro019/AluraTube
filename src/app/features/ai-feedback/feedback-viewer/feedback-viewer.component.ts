import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { FeedbackAIService } from '../../../core/services/ai-feedback-internal.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge.component';
import { SentimentLabelPipe } from '../../../shared/pipes/sentiment-label.pipe';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, ScoreGaugeComponent, SentimentLabelPipe],
  template: `
    <div *ngIf="feedback" class="flex flex-column gap-4">
      <div class="grid">
        <div class="col-12 md:col-4">
          <p-card header="Score Geral" class="h-full">
            <app-score-gauge [score]="feedback.overallScore" label="Geral"></app-score-gauge>
          </p-card>
        </div>
        <div class="col-12 md:col-4">
          <p-card header="Sentimento" class="h-full">
            <div class="text-3xl text-primary">{{ feedback.analysis.sentiment | sentimentLabel }}</div>
            <div class="text-500 mt-2">Análise de IA baseada na transcrição.</div>
          </p-card>
        </div>
        <div class="col-12 md:col-4">
          <p-card header="Comunicação" class="h-full">
            <app-score-gauge [score]="feedback.analysis.communicationScore" label="Clareza"></app-score-gauge>
          </p-card>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 md:col-6">
          <p-card header="Pontos Fortes" styleClass="h-full bg-green-50">
            <ul class="m-0 p-0 pl-3">
              <li *ngFor="let s of feedback.strengths" class="mb-2">{{ s }}</li>
            </ul>
          </p-card>
        </div>
        <div class="col-12 md:col-6">
          <p-card header="Áreas de Melhoria" styleClass="h-full bg-orange-50">
            <ul class="m-0 p-0 pl-3">
              <li *ngFor="let i of feedback.improvementAreas" class="mb-2">{{ i }}</li>
            </ul>
          </p-card>
        </div>
      </div>

      <p-card header="Recomendações da IA">
         <div *ngFor="let rec of feedback.recommendations" class="p-3 border-left-3 border-primary bg-blue-50 mb-2">
            {{ rec }}
         </div>
      </p-card>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;
  constructor(private aiService: FeedbackAIService) {}
  ngOnInit() {
    this.aiService.getAIFeedback('1').subscribe(data => this.feedback = data);
  }
}
