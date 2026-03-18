import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative bg-black-alpha-90 border-round overflow-hidden" [ngClass]="{'aspect-video': true}">
      <video #videoElement [srcObject]="stream" autoplay playsinline class="w-full h-full object-cover" [muted]="muted"></video>
      <div class="absolute bottom-0 left-0 p-2 bg-black-alpha-50 text-white text-xs w-full">
        {{ label }}
      </div>
    </div>
  `
})
export class VideoPlayerComponent {
  @Input() stream: MediaStream | null = null;
  @Input() label: string = 'Participant';
  @Input() muted: boolean = false;
}
