import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CardModule } from 'primeng/card';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { FeedbackAIService } from '../../../core/services/feedback-ai.service';
import { TranscriptionService } from '../../../core/services/transcription.service';
import { ScoreGaugeComponent } from '../../../shared/components/score-gauge/score-gauge';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge';
import { AIFeedback, Transcription } from '../../../core/models/interview.model';
import { Observable, forkJoin } from 'rxjs';

@Component({
  selector: 'app-feedback-viewer',
  standalone: true,
  imports: [CommonModule, CardModule, TabsModule, TagModule, ScoreGaugeComponent, SentimentBadgeComponent],
  template: `
    <div class="p-4" *ngIf="data$ | async as data">
      <h1 class="text-3xl font-bold mb-4">Feedback da IA - Entrevista #{{ data.feedback.interviewId }}</h1>

      <div class="grid mb-4">
        <div class="col-12 md:col-3">
          <p-card header="Score Geral">
            <app-score-gauge [score]="data.feedback.overallScore" />
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Comunicação">
            <app-score-gauge [score]="data.feedback.analysis.communicationScore" label="Comunicação" />
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Conhecimento">
            <app-score-gauge [score]="data.feedback.analysis.technicalKnowledgeScore" label="Técnico" />
          </p-card>
        </div>
        <div class="col-12 md:col-3">
          <p-card header="Sentimento">
             <div class="flex justify-content-center pt-4">
               <app-sentiment-badge [sentiment]="data.feedback.analysis.sentiment" />
             </div>
          </p-card>
        </div>
      </div>

      <p-tabs value="0">
          <p-tablist>
              <p-tab value="0">Insights</p-tab>
              <p-tab value="1">Transcrição</p-tab>
          </p-tablist>
          <p-tabpanels>
              <p-tabpanel value="0">
                  <div class="grid">
                    <div class="col-12 md:col-6">
                      <h3>Pontos Fortes</h3>
                      <ul class="text-green-600">
                        <li *ngFor="let s of data.feedback.strengths">{{ s }}</li>
                      </ul>
                    </div>
                    <div class="col-12 md:col-6">
                      <h3>Áreas de Melhoria</h3>
                      <ul class="text-orange-600">
                        <li *ngFor="let i of data.feedback.improvementAreas">{{ i }}</li>
                      </ul>
                    </div>
                    <div class="col-12">
                       <h3>Recomendações</h3>
                       <div class="bg-blue-50 p-3 border-round border-left-3 border-blue-500">
                          <p *ngFor="let r of data.feedback.recommendations">{{ r }}</p>
                       </div>
                    </div>
                  </div>
              </p-tabpanel>
              <p-tabpanel value="1">
                  <div class="transcription-container p-3 max-h-30rem overflow-y-auto">
                    <div *ngFor="let seg of data.transcription.segments" class="mb-4">
                      <div class="flex align-items-center gap-2 mb-1">
                        <p-tag [value]="seg.speaker" [severity]="seg.speaker === 'INTERVIEWER' ? 'secondary' : 'info'" />
                        <span class="text-500 text-sm">[{{ seg.startTime }}s - {{ seg.endTime }}s]</span>
                      </div>
                      <p class="m-0 text-700">{{ seg.text }}</p>
                    </div>
                  </div>
              </p-tabpanel>
          </p-tabpanels>
      </p-tabs>
    </div>
  `
})
export class FeedbackViewerComponent implements OnInit {
  data$!: Observable<{ feedback: AIFeedback, transcription: Transcription }>;

  constructor(
    private route: ActivatedRoute,
    private feedbackService: FeedbackAIService,
    private transcriptionService: TranscriptionService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.data$ = forkJoin({
        feedback: this.feedbackService.getAIFeedbackByInterviewId(id),
        transcription: this.transcriptionService.getTranscriptionByInterviewId(id)
      });
    }
  }
}
