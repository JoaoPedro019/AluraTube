import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/all.models';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, RouterModule, CardModule, ProgressBarModule, TagModule, ButtonModule],
  template: `
    <div class="feedback-viewer flex flex-column h-full">
      <div class="header-feedback flex justify-content-between align-items-center mb-4">
        <h1 class="m-0 text-2xl">Resultado da Entrevista com IA</h1>
        <p-button label="Exportar PDF" icon="pi pi-file-pdf" severity="secondary"></p-button>
      </div>

      <div class="grid" *ngIf="feedback">
        <div class="col-12 md:col-8">
          <p-card header="Análise de Desempenho">
            <div class="flex flex-column gap-3 mb-4">
              <div class="flex justify-content-between align-items-center">
                <span>Comunicação</span>
                <span class="font-bold">{{feedback.analysis.communicationScore}}%</span>
              </div>
              <p-progressBar [value]="feedback.analysis.communicationScore" [showValue]="false"></p-progressBar>

              <div class="flex justify-content-between align-items-center">
                <span>Conhecimento Técnico</span>
                <span class="font-bold">{{feedback.analysis.technicalKnowledgeScore}}%</span>
              </div>
              <p-progressBar [value]="feedback.analysis.technicalKnowledgeScore" [showValue]="false"></p-progressBar>

              <div class="flex justify-content-between align-items-center">
                <span>Confiança</span>
                <span class="font-bold">{{feedback.analysis.confidenceScore}}%</span>
              </div>
              <p-progressBar [value]="feedback.analysis.confidenceScore" [showValue]="false"></p-progressBar>
            </div>

            <h4 class="mt-4 mb-2"><i class="pi pi-thumbs-up mr-2 text-green-500"></i>Pontos Fortes</h4>
            <ul class="list-none p-0 m-0">
               <li *ngFor="let strength of feedback.strengths" class="p-2 border-round surface-50 mb-1 border-left-3 border-green-500">{{strength}}</li>
            </ul>

            <h4 class="mt-4 mb-2"><i class="pi pi-exclamation-triangle mr-2 text-orange-500"></i>Áreas de Melhoria</h4>
            <ul class="list-none p-0 m-0">
               <li *ngFor="let area of feedback.improvementAreas" class="p-2 border-round surface-50 mb-1 border-left-3 border-orange-500">{{area}}</li>
            </ul>
          </p-card>
        </div>

        <div class="col-12 md:col-4">
          <p-card header="Score Geral" class="h-full">
            <div class="flex flex-column align-items-center justify-content-center p-4">
              <div class="score-circle flex align-items-center justify-content-center border-circle border-3 border-primary" style="width: 150px; height: 150px;">
                 <span class="text-4xl font-bold text-primary">{{feedback.overallScore}}</span>
              </div>
              <p class="mt-3 font-medium uppercase text-700">Aprovado pela IA</p>
              <div class="flex gap-2 mt-2">
                <p-tag [value]="feedback.analysis.sentiment" severity="info" icon="pi pi-heart"></p-tag>
              </div>
            </div>

            <h4 class="mt-4 mb-2">Palavras-chave</h4>
            <div class="flex flex-wrap gap-2">
               <p-tag *ngFor="let kw of feedback.analysis.keywords" [value]="kw" severity="secondary"></p-tag>
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  interviewId: string = '';
  feedback?: AIFeedback;

  constructor(
    private route: ActivatedRoute,
    private feedbackAIService: FeedbackAIService
  ) {}

  ngOnInit() {
    this.interviewId = this.route.snapshot.params['id'] || '1';
    this.feedbackAIService.getAIFeedback(this.interviewId).subscribe(data => this.feedback = data);
  }
}
