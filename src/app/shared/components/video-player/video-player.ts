import { Component, Input, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="video-container shadow-2">
      <video #videoElement autoplay playsinline [muted]="isLocal"></video>
      <div class="overlay">
        <span>{{ label }}</span>
        <i class="pi pi-microphone-slash" *ngIf="isMuted"></i>
      </div>
    </div>
  `,
  styles: [`
    .video-container {
        position: relative;
        background: #000;
        border-radius: 8px;
        overflow: hidden;
        aspect-ratio: 16/9;
        width: 100%;
        max-width: 600px;
    }
    video { width: 100%; height: 100%; object-fit: cover; }
    .overlay {
        position: absolute;
        bottom: 0.5rem;
        left: 0.5rem;
        background: rgba(0,0,0,0.5);
        color: white;
        padding: 0.25rem 0.5rem;
        border-radius: 4px;
        font-size: 0.8rem;
    }
  `]
})
export class VideoPlayerComponent implements AfterViewInit {
  @Input() label: string = 'Participante';
  @Input() isLocal: boolean = false;
  @Input() isMuted: boolean = false;
  @Input() set stream(stream: MediaStream | null) {
      if(stream && this.videoElement) {
          this.videoElement.nativeElement.srcObject = stream;
      }
  }

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
      // Re-apply stream if already set
  }
}
