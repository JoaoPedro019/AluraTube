import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { SignalingService } from '../../../core/services/signaling.service';
import { RecordingService } from '../../../core/services/recording.service';
import { InterviewService } from '../../../core/services/interview.service';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player';
import { ButtonModule } from 'primeng/button';
import { Participant } from '../../../core/models/participant.model';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, VideoPlayerComponent, ButtonModule],
  template: `
    <div class="call-container">
      <div class="video-grid">
        <app-video-player *ngIf="localStream"
            [stream]="localStream"
            [participantName]="'Você'"
            [isLocal]="true"
            [audioEnabled]="audioEnabled"
            [videoEnabled]="videoEnabled">
        </app-video-player>

        <app-video-player *ngFor="let p of remoteParticipants"
            [stream]="p.stream || null"
            [participantName]="p.name"
            [audioEnabled]="p.audioEnabled"
            [videoEnabled]="p.videoEnabled">
        </app-video-player>
      </div>

      <div class="call-controls flex justify-content-center align-items-center gap-3">
        <button pButton icon="pi pi-microphone" [class.p-button-danger]="!audioEnabled" class="p-button-rounded p-button-secondary p-button-lg" (click)="toggleAudio()"></button>
        <button pButton icon="pi pi-video" [class.p-button-danger]="!videoEnabled" class="p-button-rounded p-button-secondary p-button-lg" (click)="toggleVideo()"></button>
        <button pButton icon="pi pi-record" [class.p-button-danger]="isRecording" class="p-button-rounded p-button-secondary p-button-lg" (click)="toggleRecording()" *ngIf="canRecord"></button>
        <button pButton icon="pi pi-phone" class="p-button-rounded p-button-danger p-button-lg" (click)="endCall()"></button>
      </div>

      <div class="recording-indicator" *ngIf="isRecording">
        <span class="dot"></span> REC
      </div>
    </div>
  `,
  styles: [`
    .call-container {
      height: calc(100vh - 9rem);
      display: flex;
      flex-direction: column;
      position: relative;
      background: #1a1a1a;
      border-radius: 12px;
      padding: 1rem;
    }
    .video-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 1rem;
      flex: 1;
      align-items: center;
      justify-items: center;
    }
    .call-controls {
      padding: 1rem 0;
      background: rgba(0, 0, 0, 0.5);
      border-radius: 50px;
      margin: 0 auto;
      width: fit-content;
      padding: 1rem 2rem;
    }
    .recording-indicator {
      position: absolute;
      top: 2rem;
      right: 2rem;
      background: rgba(255, 0, 0, 0.7);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 4px;
      display: flex;
      align-items: center;
      font-weight: bold;
    }
    .dot {
      width: 10px;
      height: 10px;
      background: white;
      border-radius: 50%;
      margin-right: 5px;
      animation: blink 1s infinite;
    }
    @keyframes blink {
        0% { opacity: 1; }
        50% { opacity: 0.3; }
        100% { opacity: 1; }
    }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  localStream: MediaStream | null = null;
  remoteParticipants: Participant[] = [];
  audioEnabled = true;
  videoEnabled = true;
  isRecording = false;
  canRecord = true;
  roomId: string = '';

  constructor(
    private webRTCService: WebRTCService,
    private signalingService: SignalingService,
    private recordingService: RecordingService,
    private interviewService: InterviewService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  async ngOnInit() {
    this.roomId = this.route.snapshot.params['id'];
    this.localStream = await this.webRTCService.getLocalStream();
    this.webRTCService.initializePeer('me');
    this.signalingService.connect(this.roomId);

    this.signalingService.messages$.subscribe(msg => {
      if (msg.type === 'JOINED') {
        this.addMockParticipant(msg.payload.userId, msg.payload.name);
      }
    });

    this.interviewService.updateStatus(this.roomId, 'IN_PROGRESS').subscribe();
  }

  ngOnDestroy() {
    this.webRTCService.leaveRoom();
    this.signalingService.disconnect();
    if (this.isRecording) this.recordingService.stopRecording();
  }

  addMockParticipant(userId: string, name: string) {
      // Simulating a remote participant
      this.remoteParticipants.push({
          peerId: 'peer-' + userId,
          userId,
          name,
          role: 'CANDIDATE',
          audioEnabled: true,
          videoEnabled: true,
          connectionQuality: 'EXCELLENT'
      });
  }

  toggleAudio() {
    this.audioEnabled = !this.audioEnabled;
    this.webRTCService.toggleAudio(this.audioEnabled);
  }

  toggleVideo() {
    this.videoEnabled = !this.videoEnabled;
    this.webRTCService.toggleVideo(this.videoEnabled);
  }

  toggleRecording() {
    if (this.isRecording) {
      this.recordingService.stopRecording().subscribe(() => {
          this.isRecording = false;
      });
    } else {
      this.recordingService.startRecording().subscribe(() => {
          this.isRecording = true;
      });
    }
  }

  endCall() {
    this.interviewService.updateStatus(this.roomId, 'COMPLETED').subscribe(() => {
        this.router.navigate(['/interviews']);
    });
  }
}
