import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player';

@Component({
  selector: 'app-video-grid',
  standalone: true,
  imports: [CommonModule, VideoPlayerComponent],
  template: `
    <div class="grid h-full">
      <div class="col-6 h-full p-2">
        <app-video-player [stream]="localStream" label="Você (Candidato)" [muted]="true"></app-video-player>
      </div>
      <div class="col-6 h-full p-2">
        <app-video-player [stream]="remoteStream" label="Entrevistador"></app-video-player>
      </div>
    </div>
  `
})
export class VideoGridComponent {
  @Input() localStream: MediaStream | null = null;
  @Input() remoteStream: MediaStream | null = null;
}
