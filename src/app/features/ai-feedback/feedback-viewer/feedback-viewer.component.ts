import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { DividerModule } from 'primeng/divider';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';
import { FeedbackAiService } from '../../../core/services/feedback-ai.service';
import { InterviewService } from '../../../core/services/interview.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { Interview } from '../../../core/models/interview.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge.component';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, TagModule, DividerModule, KnobModule, FormsModule, SentimentBadgeComponent],
  template: `
    <div class="grid" *ngIf="feedback">
      <div class="col-12">
        <div class="flex align-items-center gap-3 mb-4">
           <h2 class="m-0">Relatório de IA: {{ interview?.candidateName }}</h2>
           <p-tag severity="success" value="Análise Concluída"></p-tag>
        </div>
      </div>

      <div class="col-12 lg:col-4">
        <p-card title="Score Geral" class="text-center h-full">
          <div class="flex justify-content-center mb-4">
            <p-knob [(ngModel)]="feedback.overallScore" [readonly]="true" [size]="150" valueColor="#3b82f6" rangeColor="#e2e8f0"></p-knob>
          </div>
          <div class="grid">
             <div class="col-6 mb-3">
                <span class="text-500 block mb-1">Comunicação</span>
                <span class="font-bold text-xl">{{ feedback.analysis.communicationScore }}</span>
             </div>
             <div class="col-6 mb-3">
                <span class="text-500 block mb-1">Técnico</span>
                <span class="font-bold text-xl">{{ feedback.analysis.technicalKnowledgeScore }}</span>
             </div>
             <div class="col-6 mb-3">
                <span class="text-500 block mb-1">Confiança</span>
                <span class="font-bold text-xl">{{ feedback.analysis.confidenceScore }}</span>
             </div>
             <div class="col-6 mb-3">
                <span class="text-500 block mb-1">Clareza</span>
                <span class="font-bold text-xl">{{ feedback.analysis.clarityScore }}</span>
             </div>
          </div>
          <div class="mt-4">
             <span class="text-500 block mb-2">Sentimento Dominante</span>
             <app-sentiment-badge [classification]="feedback.analysis.sentiment"></app-sentiment-badge>
          </div>
        </p-card>
      </div>

      <div class="col-12 lg:col-8">
        <p-card title="Insights e Recomendações" class="h-full">
          <div class="mb-4">
            <h4 class="text-green-600 mb-2"><i class="pi pi-check-circle mr-2"></i>Pontos Fortes</h4>
            <ul class="m-0 pl-4">
              <li *ngFor="let s of feedback.strengths" class="mb-2">{{ s }}</li>
            </ul>
          </div>
          <p-divider></p-divider>
          <div class="mb-4">
            <h4 class="text-orange-600 mb-2"><i class="pi pi-info-circle mr-2"></i>Áreas de Melhoria</h4>
            <ul class="m-0 pl-4">
              <li *ngFor="let area of feedback.improvementAreas" class="mb-2">{{ area }}</li>
            </ul>
          </div>
          <p-divider></p-divider>
          <div class="mb-4">
            <h4 class="text-primary mb-2"><i class="pi pi-lightbulb mr-2"></i>Sugestões de Desenvolvimento</h4>
            <ul class="m-0 pl-4">
              <li *ngFor="let rec of feedback.recommendations" class="mb-2">{{ rec }}</li>
            </ul>
          </div>
        </p-card>
      </div>

      <div class="col-12">
        <p-card title="Transcrição da Entrevista">
           <div class="surface-100 p-4 border-round max-h-30rem overflow-y-auto">
              <div *ngFor="let segment of feedback.transcription.segments" class="mb-4">
                 <div class="flex align-items-center gap-2 mb-1">
                    <span class="font-bold" [ngClass]="segment.speaker === 'INTERVIEWER' ? 'text-primary' : 'text-green-600'">
                       {{ segment.speaker === 'INTERVIEWER' ? 'Recrutador' : 'Candidato' }}
                    </span>
                    <small class="text-500">{{ segment.startTime | number:'1.0-0' }}s - {{ segment.endTime | number:'1.0-0' }}s</small>
                 </div>
                 <div class="text-700 line-height-3">
                    {{ segment.text }}
                 </div>
              </div>
           </div>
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
      this.feedbackAiService.getAiFeedback(interviewId).subscribe(data => this.feedback = data);
    }
  }
}
