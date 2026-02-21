import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { RecordingService } from '../../../core/services/recording.service';
import { WaitingRoomComponent } from '../waiting-room/waiting-room';
import { VideoGridComponent } from '../video-grid/video-grid';
import { CallControlsComponent } from '../call-controls/call-controls';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, WaitingRoomComponent, VideoGridComponent, CallControlsComponent],
  template: `
    <div class="call-room-container h-full">
      <app-waiting-room *ngIf="!isInCall" (join)="joinCall()"></app-waiting-room>

      <div *ngIf="isInCall" class="flex flex-column h-full">
        <div class="flex-grow-1">
          <app-video-grid [localStream]="localStream" [remoteStream]="remoteStream"></app-video-grid>
        </div>
        <div class="footer p-3">
          <app-call-controls (hangup)="leaveCall()"></app-call-controls>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .call-room-container { background: #1a1a1a; color: white; border-radius: 12px; overflow: hidden; }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  isInCall = false;
  localStream: MediaStream | null = null;
  remoteStream: MediaStream | null = null; // Mocked

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtc: WebRTCService,
    private recording: RecordingService
  ) {}

  ngOnInit() {}

  async joinCall() {
    this.localStream = await this.webrtc.getLocalStream();
    this.isInCall = true;
    this.recording.startRecording(this.localStream);
  }

  async leaveCall() {
    await this.recording.stopRecording();
    this.webrtc.closeConnection();
    this.router.navigate(['/interviews']);
  }

  ngOnDestroy() {
    this.webrtc.closeConnection();
  }
}
