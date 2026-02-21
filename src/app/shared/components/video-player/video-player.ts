import { Component, Input, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="video-container">
      <video #videoElement [srcObject]="stream" autoplay playsinline [muted]="muted"></video>
      <div class="overlay" *ngIf="label">
        <span class="label">{{ label }}</span>
      </div>
    </div>
  `,
  styles: [`
    .video-container {
      position: relative;
      width: 100%;
      height: 100%;
      background: #000;
      border-radius: 8px;
      overflow: hidden;
    }
    video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .overlay {
      position: absolute;
      bottom: 10px;
      left: 10px;
      background: rgba(0, 0, 0, 0.5);
      color: white;
      padding: 2px 8px;
      border-radius: 4px;
      font-size: 12px;
    }
  `]
})
export class VideoPlayerComponent {
  @Input() stream: MediaStream | null = null;
  @Input() muted: boolean = false;
  @Input() label: string = '';
}
