import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { CardModule } from 'primeng/card';
import { KnobModule } from 'primeng/knob';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';
import { TimelineModule } from 'primeng/timeline';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, FormsModule, CardModule, KnobModule, ChipModule, DividerModule, TimelineModule, SentimentBadgeComponent],
  template: `
    <div *ngIf="feedback" class="p-4 flex flex-column gap-5">
      <div class="flex justify-content-between align-items-center">
        <div>
          <h2 class="text-3xl font-bold text-gray-900 m-0">Análise de Entrevista via IA</h2>
          <p class="text-secondary m-0">Feedback automático gerado para Maria Oliveira em {{ feedback.generatedAt | date:'dd/MM/yyyy HH:mm' }}</p>
        </div>
        <div class="flex align-items-center gap-3 bg-white p-3 border-round-lg shadow-1">
          <span class="font-bold text-gray-600">Score Geral:</span>
          <p-knob [(ngModel)]="feedback.overallScore" [readonly]="true" [size]="80" [strokeWidth]="10" valueColor="#004a8e"></p-knob>
        </div>
      </div>

      <div class="grid">
        <div class="col-12 lg:col-4">
          <p-card header="Métricas de Desempenho" styleClass="h-full">
            <div class="flex flex-column gap-4">
              <div class="flex flex-column gap-2">
                <div class="flex justify-content-between text-sm">
                    <span class="font-bold">Comunicação</span>
                    <span>{{ feedback.analysis.communicationScore }}%</span>
                </div>
                <div class="w-full bg-gray-100 border-round h-1rem overflow-hidden">
                    <div class="bg-blue-600 h-full" [style.width.%]="feedback.analysis.communicationScore"></div>
                </div>
              </div>

              <div class="flex flex-column gap-2">
                <div class="flex justify-content-between text-sm">
                    <span class="font-bold">Conhecimento Técnico</span>
                    <span>{{ feedback.analysis.technicalKnowledgeScore }}%</span>
                </div>
                <div class="w-full bg-gray-100 border-round h-1rem overflow-hidden">
                    <div class="bg-green-600 h-full" [style.width.%]="feedback.analysis.technicalKnowledgeScore"></div>
                </div>
              </div>

              <div class="flex flex-column gap-2">
                <div class="flex justify-content-between text-sm">
                    <span class="font-bold">Confiança</span>
                    <span>{{ feedback.analysis.confidenceScore }}%</span>
                </div>
                <div class="w-full bg-gray-100 border-round h-1rem overflow-hidden">
                    <div class="bg-orange-600 h-full" [style.width.%]="feedback.analysis.confidenceScore"></div>
                </div>
              </div>

              <div class="flex flex-column gap-2">
                <div class="flex justify-content-between text-sm">
                    <span class="font-bold">Clareza</span>
                    <span>{{ feedback.analysis.clarityScore }}%</span>
                </div>
                <div class="w-full bg-gray-100 border-round h-1rem overflow-hidden">
                    <div class="bg-purple-600 h-full" [style.width.%]="feedback.analysis.clarityScore"></div>
                </div>
              </div>

              <p-divider></p-divider>

              <div class="flex flex-column gap-2">
                <span class="font-bold">Sentimento Predominante:</span>
                <app-sentiment-badge [sentiment]="feedback.analysis.sentiment"></app-sentiment-badge>
              </div>

              <div class="flex flex-column gap-2">
                <span class="font-bold">Palavras-chave detectadas:</span>
                <div class="flex flex-wrap gap-2">
                  <p-chip *ngFor="let kw of feedback.analysis.keywords" [label]="kw" styleClass="text-xs"></p-chip>
                </div>
              </div>
            </div>
          </p-card>
        </div>

        <div class="col-12 lg:col-8">
            <div class="flex flex-column gap-4">
                <p-card header="Pontos Fortes & Melhorias">
                    <div class="grid">
                        <div class="col-12 md:col-6">
                            <h4 class="text-green-700 flex align-items-center gap-2 m-0 mb-3"><i class="pi pi-check-circle"></i> Pontos Fortes</h4>
                            <ul class="p-0 m-0 pl-3">
                                <li *ngFor="let s of feedback.strengths" class="mb-2">{{ s }}</li>
                            </ul>
                        </div>
                        <div class="col-12 md:col-6">
                            <h4 class="text-orange-700 flex align-items-center gap-2 m-0 mb-3"><i class="pi pi-info-circle"></i> Áreas de Melhoria</h4>
                            <ul class="p-0 m-0 pl-3">
                                <li *ngFor="let i of feedback.improvementAreas" class="mb-2">{{ i }}</li>
                            </ul>
                        </div>
                    </div>
                    <p-divider></p-divider>
                    <h4 class="text-blue-900 flex align-items-center gap-2 m-0 mb-3"><i class="pi pi-lightbulb"></i> Recomendações da IA</h4>
                    <ul class="p-0 m-0 pl-3">
                        <li *ngFor="let r of feedback.recommendations" class="mb-2 italic">{{ r }}</li>
                    </ul>
                </p-card>

                <p-card header="Transcrição Selecionada" styleClass="max-h-20rem overflow-y-auto">
                    <div class="flex flex-column gap-3">
                        <div *ngFor="let seg of feedback.transcription.segments" class="flex flex-column p-2 border-round-lg" [ngClass]="seg.speaker === 'INTERVIEWER' ? 'bg-gray-50' : 'bg-blue-50 border-left-3 border-blue-400'">
                            <span class="text-xs font-bold text-gray-500 uppercase mb-1">{{ seg.speaker === 'INTERVIEWER' ? 'Recrutadora' : 'Candidata' }}</span>
                            <p class="m-0 text-sm">{{ seg.text }}</p>
                            <span class="text-xs text-secondary mt-1">Tempo: {{ seg.startTime }}s - {{ seg.endTime }}s | Confiança: {{ seg.confidence * 100 | number:'1.0-0' }}%</span>
                        </div>
                    </div>
                </p-card>
            </div>
        </div>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;

  constructor(private feedbackAIService: FeedbackAIService) {}

  ngOnInit(): void {
    // Mocking interview ID 2
    this.feedbackAIService.getAIFeedbackByInterviewId('2').subscribe(data => {
      this.feedback = data;
    });
  }
}
