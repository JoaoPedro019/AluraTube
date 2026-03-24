import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, VideoPlayerComponent, ButtonModule, RouterModule],
  template: `
    <div class="call-container">
      <div class="video-grid">
        <app-video-player
          [stream]="localStream"
          [label]="'Você'"
          [isLocal]="true"
          [isMuted]="isMuted">
        </app-video-player>

        <app-video-player
          *ngIf="remoteStream"
          [stream]="remoteStream"
          [label]="'Candidato'">
        </app-video-player>

        <div *ngIf="!remoteStream" class="waiting-remote">
            <i class="pi pi-spin pi-spinner text-4xl mb-3"></i>
            <p>Aguardando o candidato entrar...</p>
        </div>
      </div>

      <div class="controls-bar shadow-4">
        <p-button
            [icon]="isMuted ? 'pi pi-microphone-slash' : 'pi pi-microphone'"
            (onClick)="toggleMute()"
            [severity]="isMuted ? 'danger' : 'secondary'"
            rounded="true">
        </p-button>
        <p-button
            [icon]="isVideoOff ? 'pi pi-video-slash' : 'pi pi-video'"
            (onClick)="toggleVideo()"
            [severity]="isVideoOff ? 'danger' : 'secondary'"
            rounded="true">
        </p-button>
        <p-button
            icon="pi pi-phone"
            label="Encerrar"
            severity="danger"
            rounded="true"
            routerLink="/interview/schedule">
        </p-button>
        <div class="divider"></div>
        <p-button icon="pi pi-record" [severity]="isRecording ? 'danger' : 'secondary'" label="Gravar" (onClick)="isRecording = !isRecording" rounded="true"></p-button>
      </div>
    </div>
  `,
  styles: [`
    .call-container { height: calc(100vh - 150px); display: flex; flex-direction: column; }
    .video-grid { flex: 1; display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 1rem; padding: 1rem; align-items: center; }
    .waiting-remote { background: var(--surface-card); aspect-ratio: 16/9; display: flex; flex-direction: column; align-items: center; justify-content: center; border-radius: 8px; border: 2px dashed var(--surface-border); }
    .controls-bar { background: var(--surface-overlay); padding: 1rem; border-radius: 50px; display: flex; gap: 1rem; justify-content: center; align-items: center; margin-top: 1rem; width: fit-content; align-self: center; }
    .divider { width: 1px; height: 30px; background: var(--surface-border); }
  `]
})
export class CallRoomComponent implements OnInit {
  localStream: MediaStream | null = null;
  remoteStream: MediaStream | null = null;
  isMuted = false;
  isVideoOff = false;
  isRecording = false;

  constructor(private route: ActivatedRoute, private webrtcService: WebRTCService) {}

  ngOnInit() {
    this.webrtcService.localStream$.subscribe(s => this.localStream = s);
    this.webrtcService.remoteStream$.subscribe(s => this.remoteStream = s);
    this.webrtcService.initializePeer('recrutador');

    // Simulate candidate joining after 3 seconds
    setTimeout(() => {
        const canvas = document.createElement('canvas');
        canvas.width = 640;
        canvas.height = 480;
        const ctx = canvas.getContext('2d')!;
        setInterval(() => {
            ctx.fillStyle = '#1e293b';
            ctx.fillRect(0,0,640,480);
            ctx.fillStyle = 'white';
            ctx.font = '24px Arial';
            ctx.fillText('Candidato (Simulado)', 200, 240);
        }, 100);
        (this.webrtcService as any).remoteStreamSubject.next((canvas as any).captureStream(30));
    }, 3000);
  }

  toggleMute() { this.isMuted = !this.isMuted; }
  toggleVideo() { this.isVideoOff = !this.isVideoOff; }
}
