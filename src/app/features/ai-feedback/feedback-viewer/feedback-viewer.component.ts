import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FeedbackAiService } from '../../../core/services/feedback-ai.service';
import { InterviewService } from '../../../core/services/interview.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { Interview } from '../../../core/models/interview.model';
import { Card } from 'primeng/card';
import { ProgressBar } from 'primeng/progressbar';
import { AccordionModule } from 'primeng/accordion';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge.component';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, Card, ProgressBar, AccordionModule, ScoreGaugeComponent, SentimentBadgeComponent],
  template: `
    <div *ngIf="feedback && interview" class="grid">
      <div class="col-12">
        <h1 class="text-3xl font-bold mb-2">Análise de IA: {{ interview.candidateName }}</h1>
        <p class="text-500 mb-4">Realizada em {{ feedback.generatedAt | date:'dd/MM/yyyy' }}</p>
      </div>

      <!-- Overview Scores -->
      <div class="col-12 lg:col-4">
        <p-card header="Score Geral" styleClass="text-center">
          <app-score-gauge [score]="feedback.overallScore" label="Performance Geral" [size]="150"></app-score-gauge>
          <div class="mt-4 flex justify-content-center">
             <app-sentiment-badge [sentiment]="feedback.analysis.sentiment"></app-sentiment-badge>
          </div>
        </p-card>
      </div>

      <div class="col-12 lg:col-8">
        <p-card header="Competências Detalhadas">
          <div class="mb-3">
            <span class="flex justify-content-between mb-1">Comunicação <span class="font-bold">{{ feedback.analysis.communicationScore }}%</span></span>
            <p-progressbar [value]="feedback.analysis.communicationScore" [showValue]="false"></p-progressbar>
          </div>
          <div class="mb-3">
            <span class="flex justify-content-between mb-1">Conhecimento Técnico <span class="font-bold">{{ feedback.analysis.technicalKnowledgeScore }}%</span></span>
            <p-progressbar [value]="feedback.analysis.technicalKnowledgeScore" [showValue]="false"></p-progressbar>
          </div>
          <div class="mb-3">
            <span class="flex justify-content-between mb-1">Confiança <span class="font-bold">{{ feedback.analysis.confidenceScore }}%</span></span>
            <p-progressbar [value]="feedback.analysis.confidenceScore" [showValue]="false"></p-progressbar>
          </div>
          <div class="mb-3">
            <span class="flex justify-content-between mb-1">Clareza <span class="font-bold">{{ feedback.analysis.clarityScore }}%</span></span>
            <p-progressbar [value]="feedback.analysis.clarityScore" [showValue]="false"></p-progressbar>
          </div>
        </p-card>
      </div>

      <!-- Strengths and Improvements -->
      <div class="col-12 md:col-6">
        <p-card header="Pontos Fortes" styleClass="bg-green-50">
          <ul class="list-none p-0 m-0">
            <li *ngFor="let s of feedback.strengths" class="flex align-items-center mb-3">
              <i class="pi pi-check-circle text-green-500 mr-2"></i>
              <span>{{ s }}</span>
            </li>
          </ul>
        </p-card>
      </div>

      <div class="col-12 md:col-6">
        <p-card header="Áreas de Melhoria" styleClass="bg-orange-50">
          <ul class="list-none p-0 m-0">
            <li *ngFor="let area of feedback.improvementAreas" class="flex align-items-center mb-3">
              <i class="pi pi-info-circle text-orange-500 mr-2"></i>
              <span>{{ area }}</span>
            </li>
          </ul>
        </p-card>
      </div>

      <!-- Transcription -->
      <div class="col-12">
        <p-card header="Transcrição e Recomendações">
          <p-accordion>
            <p-accordion-panel [value]="0">
                <p-accordion-header>Transcrição Completa</p-accordion-header>
                <p-accordion-content>
                    <div *ngFor="let seg of feedback.transcription.segments" class="mb-3">
                        <span class="font-bold" [class.text-primary]="seg.speaker === 'INTERVIEWER'">{{ seg.speaker }}:</span>
                        <p class="mt-1 line-height-3">{{ seg.text }}</p>
                    </div>
                </p-accordion-content>
            </p-accordion-panel>
            <p-accordion-panel [value]="1">
                <p-accordion-header>Recomendações da IA</p-accordion-header>
                <p-accordion-content>
                    <ul class="list-none p-0 m-0">
                        <li *ngFor="let rec of feedback.recommendations" class="flex align-items-center mb-2">
                            <i class="pi pi-lightbulb text-yellow-500 mr-2"></i>
                            <span>{{ rec }}</span>
                        </li>
                    </ul>
                </p-accordion-content>
            </p-accordion-panel>
          </p-accordion>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;
  interview?: Interview;

  constructor(
    private route: ActivatedRoute,
    private feedbackAiService: FeedbackAiService,
    private interviewService: InterviewService
  ) {}

  ngOnInit() {
    const interviewId = this.route.snapshot.paramMap.get('id');
    if (interviewId) {
      this.interviewService.getInterviewById(interviewId).subscribe(data => this.interview = data);
      this.feedbackAiService.getFeedbackByInterviewId(interviewId).subscribe(data => this.feedback = data);
    }
  }
}
