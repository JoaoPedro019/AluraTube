import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FeedbackAIService } from '../../core/services/feedback-ai.service';
import { AIFeedback } from '../../core/models/ai-feedback.model';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';
import { SentimentBadgeComponent } from '../../shared/components/sentiment-badge.component';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, ChipModule, DividerModule, SentimentBadgeComponent],
  template: `
    <div class="p-card shadow-2 p-4" *ngIf="feedback">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Feedback Automatizado por IA</h2>
        <app-sentiment-badge [sentiment]="feedback.analysis.sentiment" [label]="feedback.analysis.sentiment"></app-sentiment-badge>
      </div>
      <div class="grid mb-4">
        <div class="col-12 md:col-6 lg:col-3">
          <label class="font-medium text-sm text-500 mb-2 block">Comunicação</label>
          <p-progressBar [value]="feedback.analysis.communicationScore" [showValue]="true"></p-progressBar>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <label class="font-medium text-sm text-500 mb-2 block">Conhecimento Técnico</label>
          <p-progressBar [value]="feedback.analysis.technicalKnowledgeScore" [showValue]="true"></p-progressBar>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <label class="font-medium text-sm text-500 mb-2 block">Confiança</label>
          <p-progressBar [value]="feedback.analysis.confidenceScore" [showValue]="true"></p-progressBar>
        </div>
        <div class="col-12 md:col-6 lg:col-3">
          <label class="font-medium text-sm text-500 mb-2 block">Score Geral</label>
          <div class="text-3xl font-bold text-primary">{{ feedback.overallScore }}/100</div>
        </div>
      </div>
      <p-divider></p-divider>
      <div class="grid mt-4">
        <div class="col-12 md:col-6">
          <h4 class="text-green-600 mb-2"><i class="pi pi-check-circle mr-2"></i>Pontos Fortes</h4>
          <ul class="list-none p-0 m-0">
            <li class="p-2 border-bottom-1 border-300 flex align-items-center" *ngFor="let s of feedback.strengths">
              <i class="pi pi-check mr-2 text-green-500"></i> {{ s }}
            </li>
          </ul>
        </div>
        <div class="col-12 md:col-6">
          <h4 class="text-orange-600 mb-2"><i class="pi pi-exclamation-circle mr-2"></i>Áreas de Melhoria</h4>
          <ul class="list-none p-0 m-0">
            <li class="p-2 border-bottom-1 border-300 flex align-items-center" *ngFor="let imp of feedback.improvementAreas">
              <i class="pi pi-arrow-up mr-2 text-orange-500"></i> {{ imp }}
            </li>
          </ul>
        </div>
      </div>
      <div class="mt-4">
        <h4 class="mb-3">Transcrição</h4>
        <div class="p-3 bg-gray-50 border-round font-italic text-700">
           {{ feedback.transcription.fullText }}
        </div>
      </div>
      <div class="mt-4 flex gap-2">
        <p-chip [label]="kw" *ngFor="let kw of feedback.analysis.keywords" icon="pi pi-tag"></p-chip>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;

  constructor(private route: ActivatedRoute, private feedbackAIService: FeedbackAIService) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.feedbackAIService.getAIFeedback(id).subscribe((data: AIFeedback) => this.feedback = data);
  }
}
