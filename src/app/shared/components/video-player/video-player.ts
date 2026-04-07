import { Component, Input, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="video-container relative border-round overflow-hidden bg-900 aspect-video flex align-items-center justify-content-center">
      <video #videoElement class="w-full h-full object-cover" [muted]="muted" autoplay playsinline></video>
      <div class="participant-name absolute bottom-0 left-0 p-2 text-white bg-black-alpha-60 w-full font-semibold">
        {{ name }}
      </div>
      <div *ngIf="!stream" class="absolute inset-0 flex align-items-center justify-content-center text-white">
        <i class="pi pi-user text-5xl"></i>
      </div>
    </div>
  `
})
export class VideoPlayerComponent implements AfterViewInit {
  @Input() stream?: MediaStream;
  @Input() name: string = 'Participante';
  @Input() muted: boolean = false;

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    this.updateStream();
  }

  @Input() set videoStream(s: MediaStream | undefined) {
    this.stream = s;
    this.updateStream();
  }

  private updateStream() {
    if (this.videoElement && this.stream) {
      this.videoElement.nativeElement.srcObject = this.stream;
    }
  }
}
