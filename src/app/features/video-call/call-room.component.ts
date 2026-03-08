import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WebRTCService } from '../../core/services/webrtc.service';
import { RecordingService } from '../../core/services/recording.service';
import { SignalingService } from '../../core/services/signaling.service';
import { ButtonModule } from 'primeng/button';
import { Participant } from '../../core/models/participant.model';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  template: `
    <div class="video-call-container h-full flex flex-column bg-gray-900 text-white p-3 border-round shadow-4">
      <div class="header flex justify-content-between align-items-center mb-3">
        <h3 class="m-0">Sala de Entrevista: {{ roomId }}</h3>
        <div class="controls flex gap-2">
          <p-button icon="pi pi-microphone" [severity]="audioEnabled ? 'success' : 'danger'" (onClick)="toggleAudio()"></p-button>
          <p-button icon="pi pi-video" [severity]="videoEnabled ? 'success' : 'danger'" (onClick)="toggleVideo()"></p-button>
          <p-button [icon]="recording ? 'pi pi-stop' : 'pi pi-record'" [severity]="recording ? 'danger' : 'secondary'" (onClick)="toggleRecording()"></p-button>
          <p-button label="Encerrar" severity="danger" icon="pi pi-times" (onClick)="endCall()"></p-button>
        </div>
      </div>
      <div class="video-grid flex-1 grid mt-3">
        <div class="col-12 md:col-6 relative" *ngFor="let p of participants">
          <div class="video-box h-20rem bg-gray-800 border-round flex align-items-center justify-content-center border-1 border-700">
             <div class="absolute top-0 left-0 p-2 bg-black-alpha-50 text-xs border-round-top-left">{{ p.name }} ({{ p.role }})</div>
             <div class="text-xl font-bold opacity-50">{{ p.name.charAt(0) }}</div>
          </div>
        </div>
        <div class="col-12 md:col-6 relative" *ngIf="participants.length < 2">
          <div class="video-box h-20rem bg-gray-800 border-round flex align-items-center justify-content-center border-1 border-700">
             <div class="absolute top-0 left-0 p-2 bg-black-alpha-50 text-xs border-round-top-left">Você</div>
             <div class="text-xl font-bold opacity-50">U</div>
          </div>
        </div>
      </div>
      <div class="footer mt-3 flex justify-content-center align-items-center gap-4 text-xs opacity-70">
        <span>Qualidade: Excelente</span>
        <span>Participantes: {{ participants.length + 1 }}</span>
      </div>
    </div>
  `,
  styles: [`
    .video-call-container { min-height: 500px; }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  roomId: string = '';
  participants: Participant[] = [];
  audioEnabled = true;
  videoEnabled = true;
  recording = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtc: WebRTCService,
    private recordingService: RecordingService,
    private signaling: SignalingService
  ) {}

  ngOnInit() {
    this.roomId = this.route.snapshot.params['id'];
    this.signaling.connect(this.roomId);
    this.webrtc.initializePeer('user_demo');
    this.webrtc.participants$.subscribe((p: Participant[]) => this.participants = p);

    // Simulate someone joining
    setTimeout(() => {
      this.webrtc.joinRoom(this.roomId, 'João Silva', 'CANDIDATE');
    }, 2000);
  }

  toggleAudio() {
    this.audioEnabled = !this.audioEnabled;
    this.webrtc.toggleAudio(this.audioEnabled);
  }

  toggleVideo() {
    this.videoEnabled = !this.videoEnabled;
    this.webrtc.toggleVideo(this.videoEnabled);
  }

  toggleRecording() {
    if (this.recording) {
      this.recordingService.stopRecording(this.roomId).subscribe();
    } else {
      this.recordingService.startRecording(this.roomId);
    }
    this.recording = !this.recording;
  }

  endCall() {
    if (this.recording) {
      this.recordingService.stopRecording(this.roomId).subscribe();
    }
    this.webrtc.leaveRoom();
    this.signaling.disconnect();
    this.router.navigate(['/interviews']);
  }

  ngOnDestroy() {
    this.webrtc.leaveRoom();
    this.signaling.disconnect();
  }
}
