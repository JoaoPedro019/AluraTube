import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { SignalingService } from '../../../core/services/signaling.service';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player.component';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, VideoPlayerComponent, ButtonModule],
  template: `
    <div class="h-screen bg-gray-900 flex flex-column overflow-hidden fixed top-0 left-0 right-0 bottom-0 z-5">
      <!-- Header -->
      <div class="p-3 bg-black-alpha-40 text-white flex justify-content-between align-items-center">
        <div class="flex align-items-center gap-3">
            <span class="text-xl font-bold">Entrevista: {{ roomId }}</span>
            <span class="bg-red-500 px-2 py-1 border-round text-xs font-bold flex align-items-center gap-1">
                <i class="pi pi-circle-fill text-[8px]"></i> REC
            </span>
        </div>
        <div class="flex gap-2">
            <p-button icon="pi pi-users" [rounded]="true" severity="secondary"></p-button>
            <p-button icon="pi pi-comments" [rounded]="true" severity="secondary"></p-button>
        </div>
      </div>

      <!-- Video Grid -->
      <div class="flex-1 p-4 grid grid-nogutter gap-4 align-items-center justify-content-center overflow-hidden">
        <div class="col-12 md:col-6 h-full max-h-30rem">
            <app-video-player
                [stream]="localStream!"
                label="Você (Entrevistador)"
                [muted]="true">
            </app-video-player>
        </div>
        <div class="col-12 md:col-6 h-full max-h-30rem">
            <div class="bg-gray-800 border-round w-full h-full flex align-items-center justify-content-center text-gray-500">
                <div class="flex flex-column align-items-center gap-3">
                    <i class="pi pi-user text-6xl"></i>
                    <span>Aguardando Candidato...</span>
                </div>
            </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="p-4 bg-black-alpha-40 flex justify-content-center gap-4">
        <p-button [icon]="audioEnabled ? 'pi pi-microphone' : 'pi pi-microphone-slash'"
                 [severity]="audioEnabled ? 'secondary' : 'danger'"
                 [rounded]="true" (click)="toggleAudio()"></p-button>

        <p-button [icon]="videoEnabled ? 'pi pi-video' : 'pi pi-eye-slash'"
                 [severity]="videoEnabled ? 'secondary' : 'danger'"
                 [rounded]="true" (click)="toggleVideo()"></p-button>

        <p-button icon="pi pi-phone" severity="danger" [rounded]="true"
                 label="Encerrar" (click)="endCall()"></p-button>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  roomId: string = '';
  localStream?: MediaStream;
  audioEnabled = true;
  videoEnabled = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtcService: WebRTCService,
    private signalingService: SignalingService
  ) {}

  async ngOnInit() {
    this.roomId = this.route.snapshot.paramMap.get('id') || '';
    this.localStream = await this.webrtcService.getLocalStream();
    this.signalingService.connect(this.roomId);
  }

  toggleAudio() {
    this.audioEnabled = !this.audioEnabled;
    this.localStream?.getAudioTracks().forEach(track => track.enabled = this.audioEnabled);
  }

  toggleVideo() {
    this.videoEnabled = !this.videoEnabled;
    this.localStream?.getVideoTracks().forEach(track => track.enabled = this.videoEnabled);
  }

  endCall() {
    this.signalingService.disconnect();
    this.localStream?.getTracks().forEach(track => track.stop());
    this.router.navigate(['/interviews']);
  }

  ngOnDestroy() {
    this.endCall();
  }
}
