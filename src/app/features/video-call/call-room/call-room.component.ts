import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { InterviewService } from '../../../core/services/interview.service';
import { SignalingService } from '../../../core/services/signaling.service';
import { RecordingService } from '../../../core/services/recording.service';
import { Participant } from '../../../core/models/participant.model';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule],
  template: `
    <div class="call-room-container h-full flex flex-column">
      <div class="header flex justify-content-between align-items-center p-3 surface-800 text-white border-round-top">
        <h3 class="m-0">Entrevista: {{ interviewId }}</h3>
        <div class="flex gap-2">
          <p-button [label]="isRecording ? 'Gravando...' : 'Gravar'"
                    [icon]="isRecording ? 'pi pi-stop-circle' : 'pi pi-circle-fill'"
                    [severity]="isRecording ? 'danger' : 'secondary'"
                    (onClick)="toggleRecording()"></p-button>
          <p-button label="Sair" icon="pi pi-phone" severity="danger" (onClick)="leave()"></p-button>
        </div>
      </div>

      <div class="video-grid flex-1 bg-900 p-3 flex flex-wrap justify-content-center align-content-center gap-3">
        <div *ngFor="let p of participants" class="video-wrapper relative bg-800 border-round overflow-hidden" style="width: 480px; height: 360px;">
           <video #remoteVideo [autoplay]="true" [muted]="p.userId === 'me'" class="w-full h-full object-cover"></video>
           <div class="absolute bottom-0 left-0 right-0 p-2 bg-black-alpha-50 text-white flex justify-content-between">
              <span>{{ p.name }} {{ p.userId === 'me' ? '(Você)' : '' }}</span>
              <div class="flex gap-2">
                <i [class]="p.audioEnabled ? 'pi pi-microphone' : 'pi pi-microphone-slash'"></i>
                <i [class]="p.videoEnabled ? 'pi pi-video' : 'pi pi-video-slash'"></i>
              </div>
           </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .call-room-container { height: calc(100vh - 10rem); }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy, AfterViewInit {
  interviewId: string = '';
  participants: Participant[] = [];
  isRecording: boolean = false;

  @ViewChild('remoteVideo') videoElements!: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtc: WebRTCService,
    private interviewService: InterviewService,
    private signaling: SignalingService,
    private recording: RecordingService
  ) {}

  async ngOnInit() {
    this.interviewId = this.route.snapshot.paramMap.get('id') || '';
    this.signaling.connect(this.interviewId);

    const peerId = await this.webrtc.initializePeer('me');
    const localStream = await this.webrtc.mockLocalStream();

    const me: Participant = {
      peerId,
      userId: 'me',
      name: 'João Pedro',
      role: 'CANDIDATE',
      stream: localStream,
      audioEnabled: true,
      videoEnabled: true,
      connectionQuality: 'EXCELLENT'
    };

    this.webrtc.participants$.subscribe(list => {
        this.participants = list;
        this.updateVideoElements();
    });

    this.webrtc.joinRoom(this.interviewId, me);
    this.interviewService.updateStatus(this.interviewId, 'IN_PROGRESS').subscribe();
  }

  ngAfterViewInit() {
    this.updateVideoElements();
  }

  updateVideoElements() {
    // In a real app, we would map streams to elements.
    // Here we just use the mock streams.
    setTimeout(() => {
        const videos = document.querySelectorAll('video');
        videos.forEach((v: any, i) => {
            if (this.participants[i]?.stream) {
                v.srcObject = this.participants[i].stream;
            }
        });
    }, 100);
  }

  toggleRecording() {
    this.isRecording = !this.isRecording;
    if (this.isRecording) {
      this.recording.startRecording(this.interviewId);
    } else {
      this.recording.stopRecording().subscribe(() => {
          this.interviewService.updateStatus(this.interviewId, 'COMPLETED').subscribe();
      });
    }
  }

  leave() {
    this.webrtc.leaveRoom();
    this.signaling.disconnect();
    this.router.navigate(['/interviews']);
  }

  ngOnDestroy() {
    this.leave();
  }
}
