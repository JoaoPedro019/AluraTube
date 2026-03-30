import { Component, ElementRef, OnDestroy, AfterViewInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, TooltipModule],
  template: `
    <div class="video-room flex flex-column h-screen-main bg-surface-900 overflow-hidden -m-6 border-round-xl">
      <div class="flex-1 grid grid-nogutter p-4 gap-4 align-items-center justify-content-center">
        <!-- Local Video -->
        <div class="video-container relative border-round-xl overflow-hidden shadow-8 border-1 border-surface-700 col-12 md:col-5">
          <video #localVideo autoplay playsinline muted class="w-full h-full object-cover"></video>
          <div class="absolute bottom-0 left-0 p-3 w-full bg-gradient-to-t from-black-alpha-60 to-transparent">
             <span class="text-white font-medium">Você (Entrevistadora)</span>
          </div>
        </div>

        <!-- Remote Video -->
        <div class="video-container relative border-round-xl overflow-hidden shadow-8 border-1 border-surface-700 col-12 md:col-5">
          <video #remoteVideo autoplay playsinline class="w-full h-full object-cover"></video>
          <div class="absolute bottom-0 left-0 p-3 w-full bg-gradient-to-t from-black-alpha-60 to-transparent">
             <span class="text-white font-medium">João Silva (Candidato)</span>
          </div>
          <div class="absolute top-0 right-0 p-3">
             <span class="p-tag p-tag-success p-tag-rounded"><i class="pi pi-signal mr-1"></i> Excelente</span>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="controls flex align-items-center justify-content-center gap-4 py-4 surface-900 border-top-1 border-surface-700">
        <p-button icon="pi pi-microphone" [rounded]="true" size="large" severity="secondary" pTooltip="Mudar Microfone"></p-button>
        <p-button icon="pi pi-video" [rounded]="true" size="large" severity="secondary" pTooltip="Mudar Câmera"></p-button>
        <p-button icon="pi pi-desktop" [rounded]="true" size="large" severity="secondary" pTooltip="Compartilhar Tela"></p-button>
        <p-button icon="pi pi-circle-fill" [rounded]="true" size="large" [severity]="recording ? 'danger' : 'secondary'"
                  (click)="recording = !recording" [label]="recording ? 'Gravando...' : 'Gravar'"></p-button>
        <p-button icon="pi pi-phone" [rounded]="true" size="large" severity="danger" label="Encerrar" (click)="endCall()"></p-button>
      </div>
    </div>
  `,
  styles: [`
    .h-screen-main { height: calc(100vh - 120px); }
    .video-container { aspect-ratio: 16/9; background: #121212; }
    .object-cover { object-fit: cover; }
  `]
})
export class CallRoomComponent implements AfterViewInit, OnDestroy {
  @ViewChild('localVideo') localVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('remoteVideo') remoteVideo!: ElementRef<HTMLVideoElement>;

  recording = false;
  private stream?: MediaStream;

  constructor(private webrtcService: WebRTCService) {}

  async ngAfterViewInit() {
    this.stream = await this.webrtcService.getMockStream();
    if (this.localVideo) {
      this.localVideo.nativeElement.srcObject = this.stream;
    }
    if (this.remoteVideo) {
      // Simulate remote stream with the same mock
      this.remoteVideo.nativeElement.srcObject = this.stream;
    }
  }

  ngOnDestroy() {
    this.stream?.getTracks().forEach(track => track.stop());
  }

  endCall() {
    alert('Chamada finalizada. O feedback da IA será gerado em breve.');
  }
}
