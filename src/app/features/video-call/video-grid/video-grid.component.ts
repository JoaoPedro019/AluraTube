import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player.component';

@Component({
  selector: 'app-video-grid',
  standalone: true,
  imports: [CommonModule, VideoPlayerComponent],
  template: `
    <div class="grid p-2">
      <div *ngFor="let p of participants" class="col-12 md:col-6 lg:col-4 p-2">
        <app-video-player [stream]="p.stream" [label]="p.name" [muted]="p.isMe"></app-video-player>
      </div>
    </div>
  `
})
export class VideoGridComponent {
  @Input() participants: any[] = [];
}
