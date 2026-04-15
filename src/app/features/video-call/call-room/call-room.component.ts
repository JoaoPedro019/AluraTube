import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, TagModule],
  template: `
    <div class="video-call-container bg-gray-900 h-screen w-screen flex flex-column overflow-hidden">
      <!-- Header -->
      <div class="h-4rem px-4 flex align-items-center justify-content-between border-bottom-1 border-gray-800 bg-gray-900 z-5">
        <div class="flex align-items-center gap-3">
          <i class="pi pi-bolt text-primary text-2xl"></i>
          <span class="text-white font-bold text-xl">Entrevista: {{ interview?.candidateName }}</span>
          <p-tag severity="danger" value="AO VIVO" class="ml-2"></p-tag>
        </div>
        <div class="flex align-items-center gap-3">
          <div class="text-white text-right mr-3">
            <div class="font-bold">Tempo decorrido</div>
            <div class="text-primary font-mono">00:15:32</div>
          </div>
          <p-button icon="pi pi-phone" severity="danger" rounded="true" label="Sair da Chamada" (onClick)="exit()"></p-button>
        </div>
      </div>

      <!-- Main Video Area -->
      <div class="flex-1 relative p-3 flex gap-3">
        <!-- Remote Video (Mocked) -->
        <div class="flex-1 relative surface-800 border-round-xl overflow-hidden flex align-items-center justify-content-center">
            <video #remoteVideo class="w-full h-full object-cover" autoplay playsinline></video>
            <div class="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black-alpha-60 to-transparent">
                <span class="text-white font-bold">{{ interview?.candidateName }} (Candidato)</span>
            </div>
            <div *ngIf="!remoteStreamActive" class="absolute flex flex-column align-items-center gap-2">
                <i class="pi pi-user text-6xl text-gray-500"></i>
                <span class="text-gray-400">Aguardando candidato...</span>
            </div>
        </div>

        <!-- Local Video (Mocked) -->
        <div class="w-20rem surface-800 border-round-xl overflow-hidden relative shadow-6">
            <video #localVideo class="w-full h-full object-cover" autoplay muted playsinline></video>
            <div class="absolute bottom-0 left-0 w-full p-3 bg-gradient-to-t from-black-alpha-60 to-transparent text-xs">
                <span class="text-white font-bold">Você (Recrutador)</span>
            </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="h-6rem flex align-items-center justify-content-center gap-4 bg-gray-900 border-top-1 border-gray-800">
          <p-button icon="pi pi-microphone" [rounded]="true" severity="secondary" [outlined]="!micEnabled" [label]="micEnabled ? 'Mutar' : 'Ativar Mic'"></p-button>
          <p-button icon="pi pi-video" [rounded]="true" severity="secondary" [outlined]="!videoEnabled" [label]="videoEnabled ? 'Parar Vídeo' : 'Iniciar Vídeo'"></p-button>
          <p-button icon="pi pi-desktop" [rounded]="true" severity="secondary" label="Compartilhar Tela"></p-button>
          <p-button icon="pi pi-circle-fill" severity="danger" [rounded]="true" label="Gravando..." *ngIf="isRecording"></p-button>
          <p-button icon="pi pi-comments" [rounded]="true" severity="secondary" label="Chat"></p-button>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; height: 100vh; width: 100vw; }
    .object-cover { object-fit: cover; }
  `]
})
export class CallRoomComponent implements OnInit, AfterViewInit, OnDestroy {
  interview?: Interview;
  micEnabled = true;
  videoEnabled = true;
  isRecording = true;
  remoteStreamActive = false;

  @ViewChild('localVideo') localVideo!: ElementRef<HTMLVideoElement>;
  @ViewChild('remoteVideo') remoteVideo!: ElementRef<HTMLVideoElement>;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private interviewService: InterviewService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.interviewService.getInterviewById(id).subscribe(data => {
        this.interview = data;
      });
    }
  }

  ngAfterViewInit() {
    this.setupMockStreams();
  }

  setupMockStreams() {
    // Simulating WebRTC streams with canvas
    const createMockStream = (color: string, text: string) => {
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 480;
      const ctx = canvas.getContext('2d')!;

      const draw = () => {
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = 'white';
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(text, 320, 240);
        ctx.fillText(new Date().toLocaleTimeString(), 320, 280);
        requestAnimationFrame(draw);
      };
      draw();
      return canvas.captureStream(30);
    };

    if (this.localVideo) {
      this.localVideo.nativeElement.srcObject = createMockStream('#3b82f6', 'Sua Câmera');
    }

    setTimeout(() => {
        if (this.remoteVideo) {
            this.remoteVideo.nativeElement.srcObject = createMockStream('#10b981', 'Candidato: ' + (this.interview?.candidateName || ''));
            this.remoteStreamActive = true;
        }
    }, 2000);
  }

  exit() {
    this.router.navigate(['/interviews']);
  }

  ngOnDestroy() {
    // Stop mock streams
    [this.localVideo, this.remoteVideo].forEach(v => {
        if (v?.nativeElement.srcObject) {
            (v.nativeElement.srcObject as MediaStream).getTracks().forEach(t => t.stop());
        }
    });
  }
}
