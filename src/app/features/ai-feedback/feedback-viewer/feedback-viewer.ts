import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { CardModule } from 'primeng/card';
import { ProgressBarModule } from 'primeng/progressbar';
import { ChipModule } from 'primeng/chip';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, ProgressBarModule, ChipModule, SentimentBadgeComponent],
  template: `
    <div *ngIf="feedback" class="grid">
      <div class="col-12 md:col-6 lg:col-3">
        <p-card header="Score Geral" styleClass="h-full text-center">
          <div class="text-5xl font-bold text-primary mb-2">{{ feedback.overallScore }}%</div>
          <p-progressBar [value]="feedback.overallScore" [showValue]="false"></p-progressBar>
        </p-card>
      </div>
      <div class="col-12 md:col-6 lg:col-3">
        <p-card header="Sentimento" styleClass="h-full text-center">
            <app-sentiment-badge [classification]="feedback.analysis.sentiment"></app-sentiment-badge>
            <div class="mt-4 text-sm">Baseado na análise de tons e palavras-chave.</div>
        </p-card>
      </div>
      <div class="col-12 lg:col-6">
        <p-card header="Keywords & Red Flags" styleClass="h-full">
            <div class="flex flex-wrap gap-2">
                <p-chip *ngFor="let kw of feedback.analysis.keywords" [label]="kw" icon="pi pi-tag"></p-chip>
            </div>
            <div *ngIf="feedback.analysis.redFlags.length > 0" class="mt-3">
                <div class="text-red-500 font-bold mb-1"><i class="pi pi-exclamation-triangle"></i> Red Flags:</div>
                <div *ngFor="let rf of feedback.analysis.redFlags" class="text-sm text-red-400">- {{ rf }}</div>
            </div>
        </p-card>
      </div>

      <div class="col-12 lg:col-6">
        <p-card header="Pontos Fortes" styleClass="h-full bg-green-50">
            <ul class="list-none p-0">
                <li *ngFor="let s of feedback.strengths" class="mb-2">
                    <i class="pi pi-check-circle text-green-500 mr-2"></i> {{ s }}
                </li>
            </ul>
        </p-card>
      </div>

      <div class="col-12 lg:col-6">
        <p-card header="Áreas de Melhoria" styleClass="h-full bg-orange-50">
            <ul class="list-none p-0">
                <li *ngFor="let i of feedback.improvementAreas" class="mb-2">
                    <i class="pi pi-info-circle text-orange-500 mr-2"></i> {{ i }}
                </li>
            </ul>
        </p-card>
      </div>

      <div class="col-12">
        <p-card header="Transcrição Completa">
            <div class="transcription-container p-3 surface-ground border-round">
                <div *ngFor="let seg of feedback.transcription.segments" class="mb-3">
                    <span class="font-bold mr-2" [ngClass]="seg.speaker === 'INTERVIEWER' ? 'text-primary' : 'text-blue-500'">
                        {{ seg.speaker === 'INTERVIEWER' ? 'Recrutador' : 'Candidato' }}:
                    </span>
                    <span class="text-sm text-secondary mr-2">({{ seg.startTime | number:'1.0-1' }}s)</span>
                    <span>{{ seg.text }}</span>
                </div>
            </div>
        </p-card>
      </div>
    </div>
  `,
  styles: [`
    .transcription-container { max-height: 400px; overflow-y: auto; font-family: 'Courier New', monospace; line-height: 1.6; }
  `]
})
export class FeedbackViewerComponent implements OnInit {
  feedback?: AIFeedback;

  constructor(private route: ActivatedRoute, private feedbackService: FeedbackAIService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if(id) {
        this.feedbackService.getFeedbackByInterviewId(id).subscribe(f => this.feedback = f);
    }
  }
}
