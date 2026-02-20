import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-call-controls',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="controls-bar">
      <button class="btn-ctrl" (click)="toggleMic()" [ngClass]="{'muted': !micOn}">
        <span class="icon">{{ micOn ? '🎙️' : '🔇' }}</span>
      </button>
      <button class="btn-ctrl" (click)="toggleVideo()" [ngClass]="{'off': !videoOn}">
        <span class="icon">{{ videoOn ? '📹' : '📵' }}</span>
      </button>
      <button class="btn-ctrl hangup" (click)="onHangup.emit()">
        <span class="icon">📞</span>
      </button>
      <button class="btn-ctrl" (click)="toggleRecord()" [ngClass]="{'recording': isRecording}">
        <span class="icon">⏺️</span>
      </button>
    </div>
  `,
  styles: [`
    .controls-bar {
      height: 80px;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 1.5rem;
      background: #2a2a2a;
      border-radius: 8px;
    }
    .btn-ctrl {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      border: none;
      background: #444;
      color: white;
      font-size: 1.2rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }
    .btn-ctrl:hover { background: #555; }
    .btn-ctrl.muted { background: #f44336; }
    .btn-ctrl.off { background: #f44336; }
    .btn-ctrl.hangup { background: #f44336; width: 60px; height: 60px; }
    .btn-ctrl.recording { background: #ff9800; animation: pulse 1s infinite; }

    @keyframes pulse {
      0% { opacity: 1; }
      50% { opacity: 0.5; }
      100% { opacity: 1; }
    }
  `]
})
export class CallControlsComponent {
  @Output() onHangup = new EventEmitter<void>();

  micOn = true;
  videoOn = true;
  isRecording = false;

  toggleMic() { this.micOn = !this.micOn; }
  toggleVideo() { this.videoOn = !this.videoOn; }
  toggleRecord() { this.isRecording = !this.isRecording; }
}
