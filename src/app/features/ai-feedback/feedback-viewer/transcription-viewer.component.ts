import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranscriptionService } from '../../../core/services/transcription.service';
import { Transcription } from '../../../core/models/ai-feedback.model';

@Component({
  selector: 'app-transcription-viewer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="transcription-viewer" *ngIf="transcription">
      <div class="header">
        <a [routerLink]="['/ai-feedback', interviewId]" class="back-link">← Voltar ao Feedback</a>
        <h1>Transcrição da Entrevista</h1>
      </div>

      <div class="card chat-container">
        <div class="segment" *ngFor="let segment of transcription.segments"
             [ngClass]="segment.speaker === 'INTERVIEWER' ? 'interviewer' : 'candidate'">
          <div class="speaker-label">{{ segment.speaker }}</div>
          <div class="text-bubble">
            {{ segment.text }}
            <span class="time">{{ segment.startTime | number:'1.0-0' }}s</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .header { margin-bottom: 2rem; }
    .back-link { text-decoration: none; color: var(--text-color-secondary); }
    .chat-container { background: var(--surface-card); padding: 2rem; border-radius: 8px; border: 1px solid var(--surface-border); display: flex; flex-direction: column; gap: 1.5rem; }

    .segment { display: flex; flex-direction: column; max-width: 80%; }
    .candidate { align-self: flex-start; }
    .interviewer { align-self: flex-end; align-items: flex-end; }

    .speaker-label { font-size: 0.75rem; font-weight: 700; margin-bottom: 0.25rem; color: var(--text-color-secondary); }
    .text-bubble { padding: 1rem; border-radius: 12px; position: relative; line-height: 1.5; }

    .candidate .text-bubble { background: var(--surface-ground); border-bottom-left-radius: 0; }
    .interviewer .text-bubble { background: var(--primary-color); color: white; border-bottom-right-radius: 0; }

    .time { font-size: 0.7rem; opacity: 0.7; margin-left: 0.5rem; }
  `]
})
export class TranscriptionViewerComponent implements OnInit {
  transcription?: Transcription;
  interviewId: string = '';

  constructor(
    private route: ActivatedRoute,
    private transcriptionService: TranscriptionService
  ) {}

  ngOnInit() {
    this.interviewId = this.route.snapshot.paramMap.get('id') || '';
    if (this.interviewId) {
      this.transcriptionService.getTranscription(this.interviewId).subscribe(data => this.transcription = data);
    }
  }
}
