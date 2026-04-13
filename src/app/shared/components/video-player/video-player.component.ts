import { Component, Input, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-video-player',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative bg-black border-round overflow-hidden w-full h-full aspect-video flex align-items-center justify-content-center">
      <video #videoElement class="w-full h-full object-cover" [muted]="muted" autoplay playsinline></video>
      <div class="absolute bottom-0 left-0 right-0 p-2 bg-black-alpha-50 text-white text-xs flex justify-content-between align-items-center">
        <span>{{ label }}</span>
        <div class="flex gap-2">
            <i class="pi" [ngClass]="audioEnabled ? 'pi-volume-up' : 'pi-volume-off'"></i>
            <i class="pi" [ngClass]="videoEnabled ? 'pi-video' : 'pi-eye-slash'"></i>
        </div>
      </div>
    </div>
  `
})
export class VideoPlayerComponent implements AfterViewInit, OnDestroy {
  @Input() stream?: MediaStream;
  @Input() label: string = '';
  @Input() muted: boolean = false;
  @Input() audioEnabled: boolean = true;
  @Input() videoEnabled: boolean = true;

  @ViewChild('videoElement') videoElement!: ElementRef<HTMLVideoElement>;

  ngAfterViewInit() {
    if (this.stream && this.videoElement) {
      this.videoElement.nativeElement.srcObject = this.stream;
    }
  }

  ngOnDestroy() {
    if (this.videoElement?.nativeElement) {
        this.videoElement.nativeElement.srcObject = null;
    }
  }
}
