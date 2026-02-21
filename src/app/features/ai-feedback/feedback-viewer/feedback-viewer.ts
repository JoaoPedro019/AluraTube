import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FeedbackAiService } from '../../../core/services/feedback-ai.service';
import { AIFeedback } from '../../../core/models/ai-feedback.model';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge';
import { TranscriptionViewerComponent } from '../transcription-viewer/transcription-viewer';
import { InsightsPanelComponent } from '../insights-panel/insights-panel';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, ScoreGaugeComponent, TranscriptionViewerComponent, InsightsPanelComponent],
  template: `
    <div *ngIf="feedback" class="grid">
      <div class="col-12 flex justify-content-between align-items-center mb-4">
        <h1>Análise de Entrevista - IA</h1>
        <div class="flex gap-4">
          <app-score-gauge [score]="feedback.overallScore" label="Geral"></app-score-gauge>
          <app-score-gauge [score]="feedback.analysis.communicationScore" label="Comunicação"></app-score-gauge>
        </div>
      </div>

      <div class="col-12 md:col-8">
        <h3>Transcrição Completa</h3>
        <app-transcription-viewer [transcription]="feedback.transcription"></app-transcription-viewer>
      </div>

      <div class="col-12 md:col-4">
        <h3>Insights da IA</h3>
        <app-insights-panel
          [strengths]="feedback.strengths"
          [improvements]="feedback.improvementAreas"
          [keywords]="feedback.analysis.keywords">
        </app-insights-panel>
      </div>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  feedback: AIFeedback | null = null;

  constructor(private route: ActivatedRoute, private feedbackAiService: FeedbackAiService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.feedbackAiService.getAIFeedback(id).subscribe(data => this.feedback = data);
    }
  }
}
