import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { SignalingService } from '../../../core/services/signaling.service';
import { RecordingService } from '../../../core/services/recording.service';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, CardModule],
  template: `
    <div class="call-room flex flex-column h-full">
      <div class="header-call flex justify-content-between align-items-center mb-4">
        <h1 class="m-0 text-2xl">Entrevista em Andamento #{{roomId}}</h1>
        <div class="controls flex gap-2">
          <p-button [label]="isRecording ? 'Parar Gravação' : 'Gravar'" [severity]="isRecording ? 'danger' : 'info'" [icon]="isRecording ? 'pi pi-stop' : 'pi pi-circle-fill'" (click)="toggleRecording()"></p-button>
          <p-button label="Finalizar" severity="danger" icon="pi pi-phone" (click)="endCall()"></p-button>
        </div>
      </div>

      <div class="video-grid grid">
        <div class="col-12 md:col-6">
          <p-card header="Você (Entrevistador)" class="h-full">
             <div class="video-placeholder surface-200 flex align-items-center justify-content-center border-round" style="height: 300px;">
                <i class="pi pi-user text-5xl text-400"></i>
             </div>
             <p class="mt-3 text-center font-medium">Sinal: <span class="text-green-500">EXCELENTE</span></p>
          </p-card>
        </div>
        <div class="col-12 md:col-6">
          <p-card header="Candidato" class="h-full">
             <div class="video-placeholder surface-200 flex align-items-center justify-content-center border-round" style="height: 300px;">
                <i class="pi pi-user text-5xl text-400"></i>
             </div>
             <p class="mt-3 text-center font-medium">Sinal: <span class="text-green-500">EXCELENTE</span></p>
          </p-card>
        </div>
      </div>

      <div class="transcription-live mt-4 p-4 surface-card border-round shadow-1">
        <h3 class="mt-0 mb-3 text-500"><i class="pi pi-align-left mr-2"></i>Transcrição em tempo real (AI)</h3>
        <div class="messages max-h-10rem overflow-y-auto">
          <p class="m-0 text-700"><strong>AI:</strong> Iniciando transcrição automática...</p>
        </div>
      </div>
    </div>
  `
})
export class CallRoomComponent implements OnInit, OnDestroy {
  roomId: string = '';
  isRecording: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtcService: WebRTCService,
    private signalingService: SignalingService,
    private recordingService: RecordingService
  ) {}

  ngOnInit() {
    this.roomId = this.route.snapshot.params['id'] || 'teste';
    this.webrtcService.initializePeer().subscribe(peerId => {
      console.log('Peer initialized:', peerId);
      this.signalingService.connect(this.roomId).subscribe();
    });
  }

  toggleRecording() {
    if (this.isRecording) {
      this.recordingService.stopRecording().subscribe(() => {
        this.isRecording = false;
        console.log('Gravação finalizada');
      });
    } else {
      this.recordingService.startRecording().subscribe(() => {
        this.isRecording = true;
        console.log('Gravação iniciada');
      });
    }
  }

  endCall() {
    if (this.isRecording) {
      this.recordingService.stopRecording().subscribe();
    }
    this.router.navigate(['/interviews']);
  }

  ngOnDestroy() {
      // clean up connections
  }
}
