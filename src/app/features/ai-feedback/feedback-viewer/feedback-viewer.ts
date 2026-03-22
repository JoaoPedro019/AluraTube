import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AIFeedbackService } from '../../../core/services/feedback-ai.service';
import { InterviewService } from '../../../core/services/interview.service';
import { AIFeedback, Interview } from '../../../core/models/interview.model';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, ScoreGaugeComponent, ButtonModule, CardModule, TagModule, DividerModule],
  template: `
    <div class="feedback-container" *ngIf="feedback && interview">
      <div class="header-section flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Relatório de Feedback por IA</h2>
          <p class="text-secondary">Entrevista: {{ interview.candidateName }} - {{ interview.scheduledAt | date: 'dd/MM/yyyy' }}</p>
        </div>
        <button pButton label="Exportar PDF" icon="pi pi-file-pdf" class="p-button-outlined" (click)="downloadPdf()"></button>
      </div>

      <div class="grid">
        <div class="col-12 lg:col-4">
          <p-card header="Pontuação Geral">
            <div class="flex flex-column align-items-center">
              <span class="score-main">{{ feedback.overallScore }}</span>
              <p class="mb-4">Score Total</p>
            </div>
            <app-score-gauge [score]="feedback.analysis.communicationScore" label="Comunicação"></app-score-gauge>
            <app-score-gauge [score]="feedback.analysis.technicalKnowledgeScore" label="Conhecimento Técnico"></app-score-gauge>
            <app-score-gauge [score]="feedback.analysis.confidenceScore" label="Confiança"></app-score-gauge>
            <app-score-gauge [score]="feedback.analysis.clarityScore" label="Clareza"></app-score-gauge>
          </p-card>
        </div>

        <div class="col-12 lg:col-8">
          <div class="grid">
            <div class="col-12">
              <p-card header="Insights e Análise">
                <div class="mb-4">
                  <h4 class="mb-2"><i class="pi pi-check-circle text-success mr-2"></i>Pontos Fortes</h4>
                  <ul>
                    <li *ngFor="let s of feedback.strengths">{{ s }}</li>
                  </ul>
                </div>
                <p-divider></p-divider>
                <div class="mb-4">
                  <h4 class="mb-2"><i class="pi pi-exclamation-triangle text-warn mr-2"></i>Áreas de Melhoria</h4>
                  <ul>
                    <li *ngFor="let area of feedback.improvementAreas">{{ area }}</li>
                  </ul>
                </div>
                <p-divider></p-divider>
                <div>
                  <h4 class="mb-2"><i class="pi pi-lightbulb text-info mr-2"></i>Recomendações da IA</h4>
                  <ul>
                    <li *ngFor="let rec of feedback.recommendations">{{ rec }}</li>
                  </ul>
                </div>
              </p-card>
            </div>
          </div>
        </div>
      </div>

      <div class="col-12 mt-4">
          <p-card header="Palavras-chave e Sentimento">
              <div class="flex flex-wrap gap-2 mb-4">
                  <p-tag *ngFor="let key of feedback.analysis.keywords" [value]="key" severity="info"></p-tag>
              </div>
              <div class="flex align-items-center gap-2">
                  <span>Sentimento predominante:</span>
                  <p-tag [value]="feedback.analysis.sentiment" [severity]="feedback.analysis.sentiment === 'POSITIVE' ? 'success' : 'warn'"></p-tag>
              </div>
          </p-card>
      </div>
    </div>
  `,
  styles: [`
    .score-main {
      font-size: 4rem;
      font-weight: 800;
      color: var(--primary-color);
    }
    .text-success { color: #22C55E; }
    .text-warn { color: #F59E0B; }
    .text-info { color: #3B82F6; }
    ul { padding-left: 1.5rem; margin-top: 0; }
    li { margin-bottom: 0.5rem; color: var(--text-color-secondary); line-height: 1.4; }
  `]
})
export class FeedbackViewerComponent implements OnInit {
  feedback: AIFeedback | null = null;
  interview: Interview | null = null;

  constructor(
    private feedbackService: AIFeedbackService,
    private interviewService: InterviewService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const interviewId = this.route.snapshot.params['id'];
    this.feedbackService.getAIFeedback(interviewId).subscribe(data => this.feedback = data);
    this.interviewService.getInterview(interviewId).subscribe(data => {
        if (data) this.interview = data;
        else this.mockInterview(interviewId);
    });
  }

  mockInterview(id: string) {
      this.interview = {
          id,
          candidateId: 'c1',
          candidateName: 'João Silva',
          scheduledAt: new Date(),
          candidateEmail: 'joao@example.com',
          interviewerId: 'i1',
          interviewerName: 'Maria Gestora',
          duration: 45,
          status: 'COMPLETED',
          roomLink: '',
          recordingConsent: true,
          createdAt: new Date(),
          updatedAt: new Date()
      };
  }

  downloadPdf() {
    this.feedbackService.generatePdf(this.feedback!.interviewId).subscribe(blob => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `feedback-ia-${this.feedback?.interviewId}.pdf`;
        a.click();
    });
  }
}
