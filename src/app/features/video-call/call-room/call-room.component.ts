import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { WebRtcService } from '../../../core/services/webrtc.service';
import { RecordingService } from '../../../core/services/recording.service';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule],
  template: `
    <div class="video-call-container">
      <div class="video-grid">
        <div class="video-box local-video">
          <div class="video-placeholder">
            <i class="pi pi-user text-6xl"></i>
            <p>Você (Interviewer)</p>
          </div>
          <div class="video-controls">
            <p-button [icon]="micEnabled ? 'pi pi-microphone' : 'pi pi-microphone-slash'" [rounded]="true" (click)="toggleMic()" [severity]="micEnabled ? 'secondary' : 'danger'"></p-button>
            <p-button [icon]="videoEnabled ? 'pi pi-video' : 'pi pi-camera-slash'" [rounded]="true" (click)="toggleVideo()" [severity]="videoEnabled ? 'secondary' : 'danger'"></p-button>
          </div>
        </div>
        <div class="video-box remote-video">
          <div class="video-placeholder">
            <i class="pi pi-user text-6xl"></i>
            <p>Candidato (Aguardando...)</p>
          </div>
        </div>
      </div>

      <div class="call-actions mt-4 flex justify-content-center gap-2">
        <p-button label="Encerrar Chamada" icon="pi pi-phone" severity="danger" (click)="endCall()"></p-button>
        <p-button [label]="isRecording ? 'Parar Gravação' : 'Gravar Entrevista'"
                 [icon]="isRecording ? 'pi pi-stop' : 'pi pi-circle-fill'"
                 [severity]="isRecording ? 'danger' : 'warn'"
                 (click)="toggleRecording()"></p-button>
      </div>
    </div>
  `,
  styles: [`
    .video-call-container { height: 100%; display: flex; flex-direction: column; }
    .video-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; flex: 1; }
    .video-box {
      background-color: #2a2a2a;
      border-radius: 8px;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      color: white;
    }
    .video-controls { position: absolute; bottom: 1rem; display: flex; gap: 0.5rem; }
    .video-placeholder { text-align: center; }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  micEnabled = true;
  videoEnabled = true;
  isRecording = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtc: WebRtcService,
    private recording: RecordingService
  ) {}

  ngOnInit() {
    this.webrtc.initializePeer();
  }

  ngOnDestroy() {
    if (this.isRecording) this.recording.stopRecording();
  }

  toggleMic() { this.micEnabled = !this.micEnabled; }
  toggleVideo() { this.videoEnabled = !this.videoEnabled; }

  toggleRecording() {
    this.isRecording = !this.isRecording;
    if (this.isRecording) this.recording.startRecording();
    else this.recording.stopRecording();
  }

  endCall() {
    this.router.navigate(['/interviews']);
  }
}
