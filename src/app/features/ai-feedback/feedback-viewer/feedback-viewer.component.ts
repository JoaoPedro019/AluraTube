import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { InterviewService } from '../../../core/services/interview.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { Interview } from '../../../core/models/interview.model';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge.component';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-ai-feedback-viewer',
  standalone: true,
  imports: [CommonModule, RouterModule, CardModule, ButtonModule, ProgressBarModule, TagModule, ScoreGaugeComponent, SentimentBadgeComponent],
  template: `
    <div class="p-4 surface-ground min-h-full" *ngIf="feedback && interview">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-3xl font-bold text-900 mb-2">Relatório de IA - {{ interview.candidateName }}</h1>
          <p class="text-600 m-0">Análise completa gerada pelo Mistral3b a partir da gravação.</p>
        </div>
        <div class="flex gap-2">
          <button pButton pRipple label="Exportar PDF" icon="pi pi-file-pdf" class="p-button-outlined p-button-secondary"></button>
          <button pButton pRipple icon="pi pi-arrow-left" label="Voltar" class="p-button-text p-button-secondary" routerLink="../../schedule"></button>
        </div>
      </div>

      <div class="grid">
        <!-- Overview -->
        <div class="col-12 lg:col-8">
          <div class="grid">
            <div class="col-12 md:col-6 lg:col-3">
              <app-score-gauge [score]="feedback.analysis.communicationScore" label="Comunicação"></app-score-gauge>
            </div>
            <div class="col-12 md:col-6 lg:col-3">
              <app-score-gauge [score]="feedback.analysis.technicalKnowledgeScore" label="Técnico"></app-score-gauge>
            </div>
            <div class="col-12 md:col-6 lg:col-3">
              <app-score-gauge [score]="feedback.analysis.confidenceScore" label="Confiança"></app-score-gauge>
            </div>
            <div class="col-12 md:col-6 lg:col-3">
              <app-score-gauge [score]="feedback.analysis.clarityScore" label="Clareza"></app-score-gauge>
            </div>
          </div>

          <p-card header="Transcrição Relevante" class="mt-4 block shadow-2">
            <div class="flex flex-column gap-3 max-h-20rem overflow-y-auto pr-3">
               <div *ngFor="let seg of feedback.transcription.segments" class="p-3 border-round bg-50 border-left-3" [ngClass]="seg.speaker === 'INTERVIEWER' ? 'border-primary-500' : 'border-green-500 ml-4'">
                  <div class="flex justify-content-between mb-2">
                    <span class="text-xs font-bold" [ngClass]="seg.speaker === 'INTERVIEWER' ? 'text-primary-700' : 'text-green-700'">{{ seg.speaker }}</span>
                    <span class="text-xs text-400">{{ seg.startTime }}s - {{ seg.endTime }}s</span>
                  </div>
                  <p class="text-sm text-700 m-0 line-height-3">{{ seg.text }}</p>
               </div>
            </div>
          </p-card>

          <p-card header="Análise Detalhada" class="mt-4 block shadow-2">
            <div class="grid">
              <div class="col-12 md:col-6">
                <h3 class="text-900 font-bold mb-3 flex align-items-center gap-2">
                   <i class="pi pi-check-circle text-green-500"></i> Pontos Fortes
                </h3>
                <ul class="m-0 pl-3 text-700 text-sm list-disc">
                  <li *ngFor="let strength of feedback.strengths" class="mb-2">{{ strength }}</li>
                </ul>
              </div>
              <div class="col-12 md:col-6">
                <h3 class="text-900 font-bold mb-3 flex align-items-center gap-2">
                   <i class="pi pi-exclamation-circle text-orange-500"></i> Áreas de Melhoria
                </h3>
                <ul class="m-0 pl-3 text-700 text-sm list-disc">
                  <li *ngFor="let area of feedback.improvementAreas" class="mb-2">{{ area }}</li>
                </ul>
              </div>
            </div>
          </p-card>
        </div>

        <!-- Sidebar Info -->
        <div class="col-12 lg:col-4">
           <p-card header="Score Geral" class="shadow-2">
              <div class="flex flex-column align-items-center gap-3">
                 <div class="text-6xl font-black text-primary">{{ feedback.overallScore }}%</div>
                 <p-progressBar [value]="feedback.overallScore" class="w-full h-1rem" [showValue]="false"></p-progressBar>
                 <app-sentiment-badge [sentiment]="feedback.analysis.sentiment"></app-sentiment-badge>
              </div>
           </p-card>

           <p-card header="Insights IA" class="mt-4 shadow-2">
              <div class="flex flex-column gap-4">
                <div>
                   <span class="block font-medium text-700 mb-2">Recomendações:</span>
                   <div *ngFor="let rec of feedback.recommendations" class="p-3 bg-blue-50 text-blue-700 border-round border-left-3 border-blue-500 text-xs mb-2">
                     {{ rec }}
                   </div>
                </div>

                <div>
                   <span class="block font-medium text-700 mb-2">Palavras-chave extraídas:</span>
                   <div class="flex gap-2 flex-wrap">
                      <p-tag *ngFor="let kw of feedback.analysis.keywords" [value]="kw" severity="info"></p-tag>
                   </div>
                </div>

                <div *ngIf="feedback.analysis.redFlags.length > 0">
                   <span class="block font-medium text-700 mb-2 text-red-500">Red Flags Detectadas:</span>
                   <div *ngFor="let rf of feedback.analysis.redFlags" class="p-3 bg-red-50 text-red-700 border-round border-left-3 border-red-500 text-xs mb-2">
                     {{ rf }}
                   </div>
                </div>

                <div class="p-3 bg-purple-50 border-round">
                   <p class="text-xs text-purple-700 m-0 italic">
                      "A análise do Mistral sugere que o candidato possui as competências comportamentais necessárias, mas precisa de aprimoramento técnico."
                   </p>
                </div>
              </div>
           </p-card>
        </div>
      </div>
    </div>
  `
})
export class AIFeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;
  interview?: Interview;

  constructor(
    private route: ActivatedRoute,
    private feedbackAIService: FeedbackAIService,
    private interviewService: InterviewService
  ) {}

  ngOnInit() {
    const interviewId = this.route.snapshot.params['id'];
    this.interviewService.getInterviewById(interviewId).subscribe(i => this.interview = i);
    this.feedbackAIService.getAIFeedback(interviewId).subscribe(f => this.feedback = f);
  }
}
