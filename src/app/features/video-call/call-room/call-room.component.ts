import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TooltipModule } from 'primeng/tooltip';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, TooltipModule, CardModule],
  template: `
    <div class="call-container bg-black-alpha-90 h-screen flex flex-column overflow-hidden fixed top-0 left-0 w-full z-5">
      <!-- Header -->
      <div class="h-4rem px-4 flex align-items-center justify-content-between text-white border-bottom-1 border-white-alpha-20">
        <div class="flex align-items-center gap-3">
          <i class="pi pi-video text-2xl text-primary"></i>
          <span class="text-xl font-bold">Entrevista #{{interviewId}}</span>
        </div>
        <div class="flex align-items-center gap-2">
          <div class="w-1rem h-1rem border-circle bg-red-500 animation-pulse"></div>
          <span class="text-sm font-bold">REC</span>
        </div>
      </div>

      <!-- Main Video Grid -->
      <div class="flex-1 grid m-0 p-3 gap-3 relative">
        <div class="col h-full relative">
          <!-- Remote Video -->
          <div class="w-full h-full border-round-xl bg-gray-800 flex align-items-center justify-content-center overflow-hidden">
            <div class="text-center text-white">
              <div class="w-8rem h-8rem border-circle bg-gray-700 flex align-items-center justify-content-center mx-auto mb-4">
                <i class="pi pi-user text-5xl"></i>
              </div>
              <h2 class="text-2xl font-bold m-0">João Silva (Candidato)</h2>
              <p class="text-500">Aguardando vídeo do candidato...</p>
            </div>
          </div>

          <!-- Local Video Overlay -->
          <div class="absolute bottom-2 right-2 w-15rem h-10rem border-round-lg bg-gray-900 border-2 border-primary-500 shadow-8 overflow-hidden">
             <div class="w-full h-full flex align-items-center justify-content-center text-white">
                <i class="pi pi-user text-3xl"></i>
             </div>
             <div class="absolute bottom-1 left-2 text-xs font-bold text-white bg-black-alpha-40 px-2 border-round">Você</div>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="h-6rem flex align-items-center justify-content-center gap-4 border-top-1 border-white-alpha-20 bg-black-alpha-40">
        <p-button
          [icon]="audioEnabled ? 'pi pi-microphone' : 'pi pi-microphone-slash'"
          [rounded]="true"
          [severity]="audioEnabled ? 'secondary' : 'danger'"
          (click)="toggleAudio()"
          pTooltip="Mudar Microfone">
        </p-button>

        <p-button
          [icon]="videoEnabled ? 'pi pi-video' : 'pi pi-video-slash'"
          [rounded]="true"
          [severity]="videoEnabled ? 'secondary' : 'danger'"
          (click)="toggleVideo()"
          pTooltip="Mudar Câmera">
        </p-button>

        <p-button
          icon="pi pi-desktop"
          [rounded]="true"
          severity="secondary"
          pTooltip="Compartilhar Tela">
        </p-button>

        <p-button
          icon="pi pi-phone"
          [rounded]="true"
          severity="danger"
          (click)="endCall()"
          pTooltip="Encerrar Chamada"
          size="large">
        </p-button>
      </div>
    </div>
  `,
  styles: [`
    .call-container {
      background-color: #1a1a1a;
    }
    .animation-pulse {
      animation: pulse 2s infinite;
    }
    @keyframes pulse {
      0% { opacity: 1; }
      50% { opacity: 0.3; }
      100% { opacity: 1; }
    }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  interviewId?: string;
  audioEnabled = true;
  videoEnabled = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.interviewId = this.route.snapshot.paramMap.get('id') || '';
    // Mock hiding main layout scroll
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy() {
    document.body.style.overflow = 'auto';
  }

  toggleAudio() {
    this.audioEnabled = !this.audioEnabled;
  }

  toggleVideo() {
    this.videoEnabled = !this.videoEnabled;
  }

  endCall() {
    if (confirm('Deseja realmente encerrar a entrevista?')) {
      this.router.navigate(['/interviews']);
    }
  }
}
