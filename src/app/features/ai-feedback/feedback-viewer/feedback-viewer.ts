import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, ProgressBarModule, TagModule, SentimentBadgeComponent, KnobModule, FormsModule],
  template: `
    <div *ngIf="feedback" class="grid gap-4">
      <div class="col-12 flex justify-content-between align-items-center mb-4">
        <h2 class="text-3xl font-bold m-0 text-900">Análise da Entrevista - IA</h2>
        <div class="flex gap-2">
          <app-sentiment-badge [sentiment]="feedback.analysis.sentiment"></app-sentiment-badge>
          <p-tag severity="success" icon="pi pi-check" value="Processado"></p-tag>
        </div>
      </div>

      <div class="col-12 lg:col-8">
        <div class="surface-card p-4 border-round shadow-2 mb-4">
          <h3 class="text-xl font-bold mb-4 border-bottom-1 surface-border pb-2">Resumo Geral</h3>
          <p class="text-700 line-height-3 mb-4">{{feedback.transcription.fullText}}</p>

          <div class="grid">
            <div class="col-12 md:col-6">
              <h4 class="text-green-600 font-bold mb-2"><i class="pi pi-plus-circle mr-2"></i> Pontos Fortes</h4>
              <ul class="list-none p-0">
                <li *ngFor="let s of feedback.strengths" class="flex align-items-center mb-2">
                  <i class="pi pi-check text-green-500 mr-2"></i> {{s}}
                </li>
              </ul>
            </div>
            <div class="col-12 md:col-6">
              <h4 class="text-orange-600 font-bold mb-2"><i class="pi pi-exclamation-circle mr-2"></i> Pontos a Melhorar</h4>
              <ul class="list-none p-0">
                <li *ngFor="let i of feedback.improvementAreas" class="flex align-items-center mb-2">
                  <i class="pi pi-arrow-right text-orange-500 mr-2"></i> {{i}}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="surface-card p-4 border-round shadow-2">
          <h3 class="text-xl font-bold mb-4 border-bottom-1 surface-border pb-2">Recomendações Personalizadas</h3>
          <div *ngFor="let r of feedback.recommendations" class="p-3 bg-blue-50 border-left-3 border-blue-500 border-round-right mb-2">
            {{r}}
          </div>
        </div>
      </div>

      <div class="col-12 lg:col-4">
        <div class="surface-card p-4 border-round shadow-2 mb-4 text-center">
          <h3 class="text-xl font-bold mb-4">Score Geral</h3>
          <p-knob [(ngModel)]="feedback.overallScore" [size]="150" valueTemplate="{value}%" [readonly]="true"></p-knob>
        </div>

        <div class="surface-card p-4 border-round shadow-2">
          <h3 class="text-xl font-bold mb-4 border-bottom-1 surface-border pb-2">Métricas de Soft Skills</h3>

          <div class="mb-4">
            <div class="flex justify-content-between mb-2">
              <span class="font-medium">Comunicação</span>
              <span class="text-primary font-bold">{{feedback.analysis.communicationScore}}%</span>
            </div>
            <p-progressBar [value]="feedback.analysis.communicationScore" [showValue]="false"></p-progressBar>
          </div>

          <div class="mb-4">
            <div class="flex justify-content-between mb-2">
              <span class="font-medium">Confiança</span>
              <span class="text-primary font-bold">{{feedback.analysis.confidenceScore}}%</span>
            </div>
            <p-progressBar [value]="feedback.analysis.confidenceScore" [showValue]="false"></p-progressBar>
          </div>

          <div class="mb-4">
            <div class="flex justify-content-between mb-2">
              <span class="font-medium">Conhecimento Técnico</span>
              <span class="text-primary font-bold">{{feedback.analysis.technicalKnowledgeScore}}%</span>
            </div>
            <p-progressBar [value]="feedback.analysis.technicalKnowledgeScore" [showValue]="false"></p-progressBar>
          </div>

          <div>
             <span class="font-medium block mb-2">Palavras-chave detectadas:</span>
             <div class="flex flex-wrap gap-2">
                <p-tag *ngFor="let k of feedback.analysis.keywords" [value]="k" severity="secondary"></p-tag>
             </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;

  constructor(
    private interviewService: InterviewService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'] || '1';
    this.interviewService.getAIFeedback(id).subscribe(data => {
      this.feedback = data;
    });
  }
}
