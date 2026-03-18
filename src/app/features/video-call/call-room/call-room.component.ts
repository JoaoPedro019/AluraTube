import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { SignalingService } from '../../../core/services/signaling.service';
import { RecordingService } from '../../../core/services/recording.service';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player.component';
import { ButtonModule } from 'primeng/button';
import { PermissionCheckerComponent } from '../../../shared/components/permission-checker/permission-checker.component';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, VideoPlayerComponent, ButtonModule, PermissionCheckerComponent],
  template: `
    <div class="h-full flex flex-column">
      <div class="flex justify-content-between align-items-center mb-3">
        <h3>Entrevista #{{ interviewId }}</h3>
        <div class="flex gap-2">
          <p-button [label]="isRecording ? 'Parar Gravação' : 'Iniciar Gravação'"
                    [icon]="isRecording ? 'pi pi-stop' : 'pi pi-record'"
                    [severity]="isRecording ? 'danger' : 'secondary'"
                    (onClick)="toggleRecording()"></p-button>
          <p-button label="Encerrar Chamada" icon="pi pi-phone" severity="danger" (onClick)="endCall()"></p-button>
        </div>
      </div>

      <div *ngIf="!hasPermissions" class="flex-1 flex justify-content-center align-items-center">
        <app-permission-checker (requestPermissions)="getPermissions()"></app-permission-checker>
      </div>

      <div *ngIf="hasPermissions" class="flex-1 grid">
        <div class="col-12 md:col-6">
          <app-video-player [stream]="localStream" label="Eu (Candidato)" [muted]="true"></app-video-player>
        </div>
        <div class="col-12 md:col-6">
          <app-video-player [stream]="remoteStream" label="Entrevistador"></app-video-player>
        </div>
      </div>
    </div>
  `
})
export class CallRoomComponent implements OnInit, OnDestroy {
  interviewId: string | null = null;
  localStream: MediaStream | null = null;
  remoteStream: MediaStream | null = null;
  hasPermissions = false;
  isRecording = false;

  constructor(
    private route: ActivatedRoute,
    private webrtc: WebRTCService,
    private signaling: SignalingService,
    private recording: RecordingService
  ) {}

  ngOnInit() {
    this.interviewId = this.route.snapshot.paramMap.get('id');
    this.signaling.connect(this.interviewId || 'default');
    this.webrtc.localStream$.subscribe(stream => {
      this.localStream = stream;
      this.hasPermissions = !!stream;
    });
  }

  async getPermissions() {
    try {
      await this.webrtc.getMediaPermissions();
    } catch (err) {
      console.error('Error getting permissions', err);
    }
  }

  toggleRecording() {
    this.isRecording = !this.isRecording;
    if (this.isRecording) {
      this.recording.startRecording();
    } else {
      this.recording.stopRecording();
    }
  }

  endCall() {
    this.signaling.disconnect();
    // Redirect or update status
  }

  ngOnDestroy() {
    this.signaling.disconnect();
  }
}
