import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { RecordingService } from '../../../core/services/recording.service';
import { InterviewService } from '../../../core/services/interview.service';
import { Participant } from '../../../core/models/participant.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule, MessageModule, ToastModule],
  providers: [MessageService],
  template: `
    <div class="call-container h-full flex flex-column bg-gray-900 border-round-xl overflow-hidden relative">
      <div class="video-grid flex-1 p-3 flex flex-wrap justify-content-center align-items-center gap-3 overflow-hidden">
        <!-- Local Participant -->
        <div class="video-item relative bg-gray-800 border-round-lg overflow-hidden flex-1 max-w-30rem h-20rem shadow-4">
          <video #localVideo autoplay playsinline muted class="w-full h-full object-cover"></video>
          <div class="absolute bottom-0 left-0 p-2 bg-black-alpha-50 text-white text-xs w-full flex justify-content-between">
            <span>Você (Recrutadora)</span>
            <span *ngIf="!audioEnabled"><i class="pi pi-microphone-slash text-red-500"></i></span>
          </div>
        </div>

        <!-- Remote Participants -->
        <div *ngFor="let p of remoteParticipants" class="video-item relative bg-gray-800 border-round-lg overflow-hidden flex-1 max-w-30rem h-20rem shadow-4">
          <video #remoteVideo [srcObject]="p.stream" autoplay playsinline class="w-full h-full object-cover"></video>
          <div class="absolute bottom-0 left-0 p-2 bg-black-alpha-50 text-white text-xs w-full flex justify-content-between align-items-center">
            <span>{{ p.name }} ({{ p.role }})</span>
            <div class="flex gap-2">
                <i [class]="'pi pi-circle-fill text-' + getQualityColor(p.connectionQuality)" style="font-size: 8px"></i>
                <span *ngIf="!p.audioEnabled"><i class="pi pi-microphone-slash text-red-500"></i></span>
            </div>
          </div>
        </div>

        <div *ngIf="remoteParticipants.length === 0" class="flex flex-column align-items-center justify-content-center text-gray-500 w-full">
            <i class="pi pi-spin pi-spinner text-4xl mb-3"></i>
            <span>Aguardando o candidato entrar na sala...</span>
        </div>
      </div>

      <!-- Controls -->
      <div class="call-controls h-6rem bg-black-alpha-80 flex align-items-center justify-content-center gap-4 border-top-1 border-white-alpha-10">
        <p-button [icon]="audioEnabled ? 'pi pi-microphone' : 'pi pi-microphone-slash'"
                  [severity]="audioEnabled ? 'secondary' : 'danger'"
                  shape="circle"
                  (onClick)="toggleAudio()"></p-button>

        <p-button [icon]="videoEnabled ? 'pi pi-video' : 'pi pi-video-slash'"
                  [severity]="videoEnabled ? 'secondary' : 'danger'"
                  shape="circle"
                  (onClick)="toggleVideo()"></p-button>

        <p-button [label]="isRecording ? 'Parar Gravação' : 'Gravar Entrevista'"
                  [icon]="isRecording ? 'pi pi-stop-circle' : 'pi pi-circle-fill'"
                  [severity]="isRecording ? 'danger' : 'info'"
                  (onClick)="toggleRecording()"></p-button>

        <p-button icon="pi pi-phone" severity="danger" shape="circle" (onClick)="endCall()"></p-button>
      </div>

      <!-- Recording Indicator -->
      <div *ngIf="isRecording" class="absolute top-0 right-0 m-4 p-2 bg-red-600 text-white border-round-lg flex align-items-center gap-2 shadow-4">
        <span class="recording-dot"></span>
        <span class="text-xs font-bold uppercase">REC - Analisando via IA em tempo real</span>
      </div>
    </div>
  `,
  styles: [`
    .video-item video {
      transform: scaleX(-1);
    }
    .recording-dot {
      width: 10px;
      height: 10px;
      background-color: white;
      border-radius: 50%;
      animation: blink 1s infinite;
    }
    @keyframes blink {
      0% { opacity: 1; }
      50% { opacity: 0; }
      100% { opacity: 1; }
    }
  `]
})
export class CallRoomComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('localVideo') localVideoElement!: ElementRef<HTMLVideoElement>;

  interviewId: string = '';
  remoteParticipants: Participant[] = [];
  audioEnabled = true;
  videoEnabled = true;
  isRecording = false;

  private subs = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webRTCService: WebRTCService,
    private recordingService: RecordingService,
    private interviewService: InterviewService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.interviewId = this.route.snapshot.params['id'];
    this.subs.add(this.webRTCService.onParticipantJoined().subscribe(p => {
      this.remoteParticipants.push(p);
      this.messageService.add({severity: 'info', summary: 'Participante entrou', detail: `${p.name} entrou na sala.`});
    }));

    this.subs.add(this.recordingService.getRecordingStatus().subscribe(status => {
      this.isRecording = status;
    }));
  }

  async ngAfterViewInit() {
    const stream = await this.webRTCService.initializeLocalStream();
    if (this.localVideoElement) {
        this.localVideoElement.nativeElement.srcObject = stream;
    }
    this.webRTCService.joinRoom(this.interviewId, 'i1', 'Ana Souza', 'INTERVIEWER').subscribe();
  }

  ngOnDestroy(): void {
    this.webRTCService.disconnect();
    this.subs.unsubscribe();
  }

  toggleAudio() {
    this.audioEnabled = !this.audioEnabled;
    this.webRTCService.toggleAudio(this.audioEnabled);
  }

  toggleVideo() {
    this.videoEnabled = !this.videoEnabled;
    this.webRTCService.toggleVideo(this.videoEnabled);
  }

  toggleRecording() {
    if (!this.isRecording) {
      this.recordingService.startRecording(this.interviewId).subscribe(() => {
        this.messageService.add({severity: 'warn', summary: 'Gravação Iniciada', detail: 'A entrevista está sendo gravada e será analisada por IA.'});
      });
    } else {
      this.recordingService.stopRecording().subscribe(() => {
        this.messageService.add({severity: 'success', summary: 'Gravação Finalizada', detail: 'O vídeo foi enviado para transcrição e análise.'});
      });
    }
  }

  endCall() {
    if (this.isRecording) {
        this.recordingService.stopRecording().subscribe();
    }
    this.interviewService.updateInterviewStatus(this.interviewId, 'COMPLETED').subscribe();
    this.router.navigate(['/interviews/schedule']);
  }

  getQualityColor(quality: string): string {
    switch (quality) {
        case 'EXCELLENT': return 'green-500';
        case 'GOOD': return 'blue-500';
        case 'POOR': return 'orange-500';
        default: return 'red-500';
    }
  }
}
