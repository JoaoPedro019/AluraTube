import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Transcription } from '../../../core/models/ai-feedback.model';
import { TimeFormatPipe } from '../../../shared/pipes/time-format.pipe';

@Component({
  selector: 'app-transcription-viewer',
  standalone: true,
  imports: [CommonModule, TimeFormatPipe],
  template: `
    <div class="transcription-container">
      <div *ngFor="let seg of transcription.segments" class="segment mb-3">
        <div class="flex gap-2 align-items-center mb-1">
          <span class="font-bold" [class.interviewer]="seg.speaker === 'INTERVIEWER'">{{ seg.speaker }}</span>
          <span class="text-sm text-500">{{ seg.startTime | timeFormat }}</span>
        </div>
        <p class="m-0">{{ seg.text }}</p>
      </div>
    </div>
  `,
  styles: [`
    .interviewer { color: var(--p-primary-color); }
    .segment { border-left: 2px solid #eee; padding-left: 1rem; }
  `]
})
export class TranscriptionViewerComponent {
  @Input() transcription!: Transcription;
}
