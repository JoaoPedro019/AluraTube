import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TooltipModule } from 'primeng/tooltip';
import { InterviewService } from '../../../core/services/interview.service';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { RecordingService } from '../../../core/services/recording.service';
import { Interview } from '../../../core/models/interview.model';
import { Participant } from '../../../core/models/participant.model';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, CardModule, TooltipModule],
  template: `
    <div class="call-room h-screen bg-black-900 overflow-hidden flex flex-column" *ngIf="interview">
      <!-- Header -->
      <header class="flex align-items-center justify-content-between p-3 surface-800 text-white shadow-3 z-5">
        <div class="flex align-items-center gap-3">
          <img src="https://www.ciee.org.br/wp-content/themes/ciee-portal/img/ciee-logo.png" alt="CIEE Logo" height="25" class="mr-2 filter-invert">
          <span class="font-bold border-left-1 border-400 pl-3">Chamada: {{ interview.candidateName }}</span>
        </div>
        <div class="flex align-items-center gap-3">
          <div class="px-3 py-1 bg-red-500 border-round text-xs font-bold pulse-recording" *ngIf="isRecording">REC 00:15:32</div>
          <div class="flex align-items-center gap-2 text-green-500">
             <i class="pi pi-shield text-sm"></i>
             <span class="text-xs font-medium">Conexão CIEE Segura</span>
          </div>
        </div>
      </header>

      <!-- Video Grid -->
      <div class="flex-grow-1 relative flex align-items-center justify-content-center p-4">
        <div class="grid w-full h-full p-2">
          <!-- Remote Video (Mock) -->
          <div class="col-12 md:col-6 relative overflow-hidden border-round bg-black-700 shadow-5 border-2 border-primary-500 flex align-items-center justify-content-center">
             <div class="flex flex-column align-items-center gap-3 text-white">
                <div class="w-10rem h-10rem bg-gray-600 border-circle flex align-items-center justify-content-center text-5xl">JS</div>
                <span class="font-bold text-xl">{{ interview.candidateName }} (Remoto)</span>
             </div>
             <div class="absolute bottom-0 left-0 p-3 w-full bg-gradient-bottom">
                <span class="text-xs text-white font-medium">Excelente Conexão</span>
             </div>
          </div>

          <!-- Local Video (Mock) -->
          <div class="col-12 md:col-6 relative overflow-hidden border-round bg-black-700 shadow-5 border-2 border-700 flex align-items-center justify-content-center">
             <div class="flex flex-column align-items-center gap-3 text-white">
                <div class="w-10rem h-10rem bg-primary-700 border-circle flex align-items-center justify-content-center text-5xl">JG</div>
                <span class="font-bold text-xl">Você (Interviewer)</span>
             </div>
             <div class="absolute bottom-0 left-0 p-3 w-full bg-gradient-bottom">
                <span class="text-xs text-white font-medium">Áudio/Vídeo Ok</span>
             </div>
          </div>
        </div>

        <!-- Floating Chat Sidebar (Mock) -->
        <div class="absolute right-0 top-0 h-full w-20rem bg-white-alpha-10 shadow-8 z-2 backdrop-blur-sm p-4 text-white flex flex-column gap-4 border-left-1 border-white-alpha-20 mr-4" style="margin-top: 1rem; height: calc(100% - 2rem); border-radius: 1rem;">
           <h3 class="text-lg font-bold border-bottom-1 border-white-alpha-20 pb-3">Insights IA Real-time</h3>
           <div class="flex flex-column gap-3">
              <div class="bg-white-alpha-10 p-3 border-round border-left-3 border-primary-400">
                 <p class="text-xs m-0 text-white-alpha-80 mb-1">Palavra-Chave Detectada:</p>
                 <span class="font-bold text-sm">"Experiência em Backend"</span>
              </div>
              <div class="bg-white-alpha-10 p-3 border-round border-left-3 border-green-400">
                 <p class="text-xs m-0 text-white-alpha-80 mb-1">Análise de Tom:</p>
                 <span class="font-bold text-sm">Altamente Confiante (92%)</span>
              </div>
              <div class="bg-white-alpha-10 p-3 border-round border-left-3 border-yellow-400">
                 <p class="text-xs m-0 text-white-alpha-80 mb-1">Alerta IA:</p>
                 <span class="font-bold text-sm">Candidato citou Node.js mas hesitou nos detalhes.</span>
              </div>
           </div>
        </div>
      </div>

      <!-- Controls -->
      <footer class="surface-800 p-4 flex align-items-center justify-content-center gap-3 z-5 border-top-1 border-white-alpha-10 shadow-8">
        <button pButton pRipple icon="pi pi-microphone" class="p-button-rounded p-button-secondary p-button-lg shadow-4"></button>
        <button pButton pRipple icon="pi pi-video" class="p-button-rounded p-button-secondary p-button-lg shadow-4"></button>
        <button pButton pRipple icon="pi pi-desktop" class="p-button-rounded p-button-secondary p-button-lg shadow-4"></button>
        <button pButton pRipple icon="pi pi-circle-fill" [ngClass]="isRecording ? 'p-button-danger shadow-red-500 animate-pulse' : 'p-button-secondary'" class="p-button-rounded p-button-lg shadow-4" (click)="toggleRecording()" pTooltip="Gravar Entrevista (IA Consent)"></button>

        <div class="flex-grow-1"></div>

        <button pButton pRipple label="Encerrar Chamada" icon="pi pi-phone" class="p-button-rounded p-button-danger p-button-lg shadow-4 px-5" (click)="endCall()"></button>
      </footer>
    </div>
  `,
  styles: [`
    .call-room { height: 100vh !important; }
    .bg-black-900 { background-color: #0c0e12; }
    .bg-black-700 { background-color: #1a1e26; }
    .bg-white-alpha-10 { background-color: rgba(255, 255, 255, 0.05); }
    .bg-white-alpha-20 { background-color: rgba(255, 255, 255, 0.1); }
    .bg-gradient-bottom { background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%); }
    .filter-invert { filter: invert(1); }
    .pulse-recording { animation: pulse-red 2s infinite; }
    @keyframes pulse-red {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(239, 68, 68, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
    }
    .shadow-red-500 { box-shadow: 0 0 15px rgba(239, 68, 68, 0.5); }
    .backdrop-blur-sm { backdrop-filter: blur(8px); }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  interview?: Interview;
  isRecording = false;
  participants: Participant[] = [];

  constructor(
    private route: ActivatedRoute,
    private interviewService: InterviewService,
    private webrtcService: WebRTCService,
    private recordingService: RecordingService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.interviewService.getInterviewById(id).subscribe(i => {
      this.interview = i;
      if (this.interview) {
        this.interviewService.updateInterviewStatus(this.interview.id, 'IN_PROGRESS');
      }
    });

    this.recordingService.isRecording$.subscribe(res => this.isRecording = res);
  }

  toggleRecording() {
    if (this.isRecording) {
      this.recordingService.stopRecording();
    } else {
      this.recordingService.startRecording(this.interview?.id || '');
    }
  }

  endCall() {
    if (this.isRecording) {
      this.recordingService.stopRecording();
    }
    if (this.interview) {
      this.interviewService.updateInterviewStatus(this.interview.id, 'COMPLETED');
    }
    this.router.navigate(['/interview/schedule']);
  }

  ngOnDestroy() {
    // Cleanup WebRTC and Recording resources
  }
}
