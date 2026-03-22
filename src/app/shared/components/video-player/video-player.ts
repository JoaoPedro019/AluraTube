import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="video-container" [class.local]="isLocal">
      <video #videoElement [srcObject]="stream" autoplay playsinline [muted]="isLocal"></video>
      <div class="video-overlay">
        <span class="participant-name">{{ participantName }}</span>
        <div class="video-status">
            <i class="pi pi-microphone" *ngIf="!audioEnabled"></i>
            <i class="pi pi-video" *ngIf="!videoEnabled"></i>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .video-container {
      position: relative;
      width: 100%;
      height: 100%;
      background: #202124;
      border-radius: 8px;
      overflow: hidden;
      aspect-ratio: 16/9;
    }
    video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .video-overlay {
      position: absolute;
      bottom: 10px;
      left: 10px;
      right: 10px;
      display: flex;
      justify-content: space-between;
      color: white;
      background: rgba(0, 0, 0, 0.4);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }
    .participant-name {
        font-size: 0.8rem;
        font-weight: 500;
    }
    .video-status i {
        color: #EA4335;
        margin-left: 0.5rem;
    }
  `]
})
export class VideoPlayerComponent {
  @Input() stream: MediaStream | null = null;
  @Input() participantName: string = '';
  @Input() isLocal: boolean = false;
  @Input() audioEnabled: boolean = true;
  @Input() videoEnabled: boolean = true;
}
