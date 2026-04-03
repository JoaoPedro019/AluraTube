import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';
import { FeedbackAiService } from '../../core/services/feedback-ai.service';
import { AIFeedback } from '../../core/models/interview.model';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, KnobModule, FormsModule],
  template: `
    <div class="grid" *ngIf="feedback">
      <div class="col-12 md:col-8">
        <p-card header="Transcrição da Entrevista">
          <div class="transcription-container max-h-30rem overflow-y-auto">
            <div *ngFor="let seg of feedback.transcription.segments" class="mb-4">
              <div class="flex align-items-center mb-1">
                <span class="font-bold mr-2">{{ seg.speaker === 'INTERVIEWER' ? 'Recrutador' : 'Candidato' }}:</span>
                <small class="text-500">{{ seg.startTime | number:'1.1-1' }}s - {{ seg.endTime | number:'1.1-1' }}s</small>
              </div>
              <p class="m-0 text-700 bg-gray-50 p-3 border-round-lg">{{ seg.text }}</p>
            </div>
          </div>
        </p-card>

        <p-card header="Análise Detalhada" class="mt-4">
          <div class="grid">
            <div class="col-12 md:col-6" *ngFor="let score of scores">
              <label class="block mb-2 font-medium">{{ score.label }}</label>
              <p-progressBar [value]="score.value" [showValue]="true" color="#3B82F6"></p-progressBar>
            </div>
          </div>
        </p-card>
      </div>

      <div class="col-12 md:col-4">
        <p-card header="Score Geral" class="text-center mb-4">
          <p-knob [(ngModel)]="feedback.overallScore" [size]="150" [readonly]="true" valueColor="#3B82F6" rangeColor="#f1f5f9"></p-knob>
        </p-card>

        <p-card header="Pontos Fortes" class="mb-4">
          <ul class="list-none p-0 m-0">
            <li *ngFor="let s of feedback.strengths" class="flex align-items-start mb-2">
              <i class="pi pi-check-circle text-green-500 mr-2 mt-1"></i>
              <span>{{ s }}</span>
            </li>
          </ul>
        </p-card>

        <p-card header="Sugestões de Melhoria">
          <ul class="list-none p-0 m-0">
            <li *ngFor="let r of feedback.recommendations" class="flex align-items-start mb-2">
              <i class="pi pi-info-circle text-blue-500 mr-2 mt-1"></i>
              <span>{{ r }}</span>
            </li>
          </ul>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private feedbackService = inject(FeedbackAiService);
  feedback?: AIFeedback;

  scores: any[] = [];

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.feedbackService.getInterviewFeedback(id).subscribe(data => {
      this.feedback = data;
      this.scores = [
        { label: 'Comunicação', value: data.analysis.communicationScore },
        { label: 'Conhecimento Técnico', value: data.analysis.technicalKnowledgeScore },
        { label: 'Confiança', value: data.analysis.confidenceScore },
        { label: 'Clareza', value: data.analysis.clarityScore }
      ];
    });
  }
}
