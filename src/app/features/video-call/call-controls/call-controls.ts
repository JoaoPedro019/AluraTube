import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-call-controls',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  template: `
    <div class="flex justify-content-center gap-3 p-3 bg-gray-900 border-round-xl">
      <p-button [icon]="micEnabled ? 'pi pi-microphone' : 'pi pi-microphone-slash'"
        [severity]="micEnabled ? 'secondary' : 'danger'" [rounded]="true" (onClick)="toggleMic()"></p-button>
      <p-button [icon]="videoEnabled ? 'pi pi-video' : 'pi pi-video-slash'"
        [severity]="videoEnabled ? 'secondary' : 'danger'" [rounded]="true" (onClick)="toggleVideo()"></p-button>
      <p-button icon="pi pi-phone" severity="danger" [rounded]="true" (onClick)="hangup.emit()"></p-button>
    </div>
  `
})
export class CallControlsComponent {
  @Output() hangup = new EventEmitter<void>();
  micEnabled = true;
  videoEnabled = true;

  toggleMic() { this.micEnabled = !this.micEnabled; }
  toggleVideo() { this.videoEnabled = !this.videoEnabled; }
}
