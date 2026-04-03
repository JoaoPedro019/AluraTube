import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule],
  template: `
    <div class="h-full flex flex-column bg-gray-900 border-round-xl overflow-hidden p-3">
      <div class="flex-1 grid grid-nogutter relative">
        <div class="col-12 md:col-6 p-2">
          <div class="video-container bg-black-alpha-90 border-round-lg relative overflow-hidden h-full flex align-items-center justify-content-center">
            <video #remoteVideo autoplay playsinline class="w-full h-full object-fit-cover"></video>
            <div class="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black-alpha-60 to-transparent">
              <span class="text-white font-medium">Candidato</span>
            </div>
          </div>
        </div>
        <div class="col-12 md:col-6 p-2">
          <div class="video-container bg-black-alpha-90 border-round-lg relative overflow-hidden h-full flex align-items-center justify-content-center">
            <video #localVideo autoplay muted playsinline class="w-full h-full object-fit-cover"></video>
            <div class="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black-alpha-60 to-transparent">
              <span class="text-white font-medium">Você (Recrutador)</span>
            </div>
          </div>
        </div>
      </div>

      <div class="call-controls flex justify-content-center align-items-center gap-4 py-4 bg-gray-900">
        <p-button icon="pi pi-microphone" rounded severity="secondary" size="large"></p-button>
        <p-button icon="pi pi-video" rounded severity="secondary" size="large"></p-button>
        <p-button icon="pi pi-desktop" rounded severity="secondary" size="large"></p-button>
        <p-button icon="pi pi-phone" rounded severity="danger" size="large" label="Sair"></p-button>
      </div>
    </div>
  `,
  styles: [`
    .video-container {
      min-height: 400px;
    }
  `]
})
export class CallRoomComponent implements AfterViewInit, OnDestroy {
  @ViewChild('localVideo') localVideoRef!: ElementRef<HTMLVideoElement>;
  @ViewChild('remoteVideo') remoteVideoRef!: ElementRef<HTMLVideoElement>;

  private localStream?: MediaStream;
  private canvasInterval: any;

  ngAfterViewInit() {
    this.startMockStreams();
  }

  private startMockStreams() {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d')!;

    this.canvasInterval = setInterval(() => {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 640, 480);
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(320 + Math.sin(Date.now() / 500) * 50, 240, 20, 0, Math.PI * 2);
      ctx.fill();
    }, 33);

    this.localStream = canvas.captureStream(30);
    if (this.localVideoRef) {
      this.localVideoRef.nativeElement.srcObject = this.localStream;
    }
    if (this.remoteVideoRef) {
      this.remoteVideoRef.nativeElement.srcObject = this.localStream;
    }
  }

  ngOnDestroy() {
    if (this.canvasInterval) clearInterval(this.canvasInterval);
    this.localStream?.getTracks().forEach(track => track.stop());
  }
}
