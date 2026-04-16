import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge.component';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, ScoreGaugeComponent, SentimentBadgeComponent],
  template: `
    <div *ngIf="feedback" class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Feedback da IA - Entrevista #{{ interviewId }}</h2>
        <div class="flex align-items-center gap-3">
           <span class="text-500">Sentimento Geral:</span>
           <app-sentiment-badge [sentiment]="feedback.analysis.sentiment"></app-sentiment-badge>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 md:col-3">
          <p-card header="Score Geral" class="h-full">
            <app-score-gauge [score]="feedback.overallScore" label="Geral"></app-score-gauge>
          </p-card>
        </div>
        <div class="col-12 md:col-9">
          <p-card header="Competências" class="h-full">
            <div class="grid">
              <div class="col-6 mb-3">
                <span class="block mb-2 font-medium">Comunicação</span>
                <p-progressBar [value]="feedback.analysis.communicationScore"></p-progressBar>
              </div>
              <div class="col-6 mb-3">
                <span class="block mb-2 font-medium">Conhecimento Técnico</span>
                <p-progressBar [value]="feedback.analysis.technicalKnowledgeScore"></p-progressBar>
              </div>
              <div class="col-6 mb-3">
                <span class="block mb-2 font-medium">Confiança</span>
                <p-progressBar [value]="feedback.analysis.confidenceScore"></p-progressBar>
              </div>
              <div class="col-6 mb-3">
                <span class="block mb-2 font-medium">Clareza</span>
                <p-progressBar [value]="feedback.analysis.clarityScore"></p-progressBar>
              </div>
            </div>
          </p-card>
        </div>

        <div class="col-12 md:col-6">
          <p-card header="Pontos Fortes" class="h-full border-left-3 border-green-500">
            <ul class="list-none p-0 m-0">
              <li *ngFor="let s of feedback.strengths" class="flex align-items-center mb-2">
                <i class="pi pi-check-circle text-green-500 mr-2"></i>
                <span>{{ s }}</span>
              </li>
            </ul>
          </p-card>
        </div>

        <div class="col-12 md:col-6">
          <p-card header="Pontos de Melhoria" class="h-full border-left-3 border-orange-500">
            <ul class="list-none p-0 m-0">
              <li *ngFor="let s of feedback.improvementAreas" class="flex align-items-center mb-2">
                <i class="pi pi-arrow-circle-up text-orange-500 mr-2"></i>
                <span>{{ s }}</span>
              </li>
            </ul>
          </p-card>
        </div>

        <div class="col-12">
          <p-card header="Recomendações da IA">
            <p *ngFor="let r of feedback.recommendations" class="mb-2">
               <i class="pi pi-lightbulb text-yellow-500 mr-2"></i> {{ r }}
            </p>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  interviewId: string = '';
  feedback?: AIFeedback;

  constructor(private route: ActivatedRoute, private feedbackAI: FeedbackAIService) {}

  ngOnInit() {
    this.interviewId = this.route.snapshot.paramMap.get('id') || '';
    this.feedbackAI.getFeedback(this.interviewId).subscribe(data => this.feedback = data);
  }
}
