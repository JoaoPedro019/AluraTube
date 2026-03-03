import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { FeedbackAiService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, TagModule],
  template: `
    <div *ngIf="feedback" class="feedback-viewer">
      <div class="grid">
        <div class="col-12 md:col-8">
          <p-card header="Transcrição e Análise">
             <div class="mb-4">
                <span class="font-bold">Resumo da Transcrição:</span>
                <p class="text-secondary">{{feedback.transcription.fullText}}</p>
             </div>

             <div class="mb-4">
               <span class="font-bold block mb-2">Pontos Fortes:</span>
               <ul class="list-none p-0">
                 <li *ngFor="let s of feedback.strengths" class="mb-1">
                   <i class="pi pi-check-circle text-success mr-2"></i>{{s}}
                 </li>
               </ul>
             </div>

             <div class="mb-4">
               <span class="font-bold block mb-2">Áreas de Melhoria:</span>
               <ul class="list-none p-0">
                 <li *ngFor="let i of feedback.improvementAreas" class="mb-1">
                   <i class="pi pi-info-circle text-info mr-2"></i>{{i}}
                 </li>
               </ul>
             </div>
          </p-card>
        </div>

        <div class="col-12 md:col-4">
          <p-card header="Scores da IA">
            <div class="mb-3">
              <label>Comunicação: {{feedback.analysis.communicationScore}}%</label>
              <p-progressbar [value]="feedback.analysis.communicationScore" [showValue]="false"></p-progressbar>
            </div>
            <div class="mb-3">
              <label>Conhecimento Técnico: {{feedback.analysis.technicalKnowledgeScore}}%</label>
              <p-progressbar [value]="feedback.analysis.technicalKnowledgeScore" [showValue]="false"></p-progressbar>
            </div>
            <div class="mb-3">
              <label>Confiança: {{feedback.analysis.confidenceScore}}%</label>
              <p-progressbar [value]="feedback.analysis.confidenceScore" [showValue]="false"></p-progressbar>
            </div>

            <hr class="my-4"/>

            <div class="text-center">
               <div class="text-xl font-bold mb-2">Score Geral</div>
               <div class="text-4xl font-bold text-primary">{{feedback.overallScore}}</div>
            </div>
          </p-card>

          <p-card header="Palavras-chave" class="mt-4">
            <div class="flex flex-wrap gap-2">
              <p-tag *ngFor="let k of feedback.analysis.keywords" [value]="k" severity="info"></p-tag>
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .text-success { color: #28a745; }
    .text-info { color: #17a2b8; }
  `]
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;

  constructor(
    private route: ActivatedRoute,
    private feedbackAi: FeedbackAiService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.feedbackAi.getFeedback(id).subscribe(res => this.feedback = res);
    }
  }
}
