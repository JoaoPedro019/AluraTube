import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="video-container relative bg-black border-round overflow-hidden" style="aspect-ratio: 16/9;">
      <div *ngIf="!stream" class="flex align-items-center justify-content-center h-full text-white">
        Câmera Desligada
      </div>
      <video *ngIf="stream" [srcObject]="stream" autoplay playsinline class="w-full h-full"></video>
      <div class="absolute bottom-0 left-0 p-2 bg-black-alpha-50 text-white text-xs">{{ label }}</div>
    </div>
  `
})
export class VideoPlayerComponent {
  @Input() stream: MediaStream | null = null;
  @Input() label: string = 'Usuário';
}
