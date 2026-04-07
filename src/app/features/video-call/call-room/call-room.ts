import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { DrawerModule } from 'primeng/drawer';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { SignalingService } from '../../../core/services/signaling.service';
import { RecordingService } from '../../../core/services/recording.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, DrawerModule, VideoPlayerComponent],
  template: `
    <div class="call-room-container relative h-full bg-900 overflow-hidden flex flex-column">
      <div class="video-grid flex-grow-1 p-4 grid">
        <div class="col-12 md:col-6 p-2 h-full">
          <app-video-player [stream]="localStream" name="Você" [muted]="true" />
        </div>
        <div class="col-12 md:col-6 p-2 h-full">
          <app-video-player [stream]="remoteStream" [name]="remoteName" />
        </div>
      </div>
      <div class="controls-bar absolute bottom-0 left-0 w-full p-4 flex justify-content-center gap-4 bg-black-alpha-40">
        <p-button icon="pi pi-microphone" [rounded]="true" [text]="!micEnabled" [severity]="micEnabled ? 'secondary' : 'danger'" (onClick)="toggleMic()" />
        <p-button icon="pi pi-video" [rounded]="true" [text]="!camEnabled" [severity]="camEnabled ? 'secondary' : 'danger'" (onClick)="toggleCam()" />
        <p-button icon="pi pi-phone" [rounded]="true" severity="danger" (onClick)="endCall()" />
        <p-button [icon]="isRecording ? 'pi pi-stop-circle' : 'pi pi-circle-fill'" [rounded]="true" [severity]="isRecording ? 'danger' : 'secondary'" (onClick)="toggleRecording()" />
        <p-button icon="pi pi-comments" [rounded]="true" [severity]="'secondary'" (onClick)="chatVisible = true" />
      </div>
      <p-drawer [(visible)]="chatVisible" position="right">
        <h3>Chat da Entrevista</h3>
        <div class="chat-messages p-3 h-full overflow-y-auto">
          <!-- Chat messages here -->
          <div class="message mb-2"><span class="font-bold">Interviewer:</span> Olá!</div>
        </div>
      </p-drawer>
    </div>
  `
})
export class CallRoomComponent implements OnInit, OnDestroy {
  localStream?: MediaStream;
  remoteStream?: MediaStream;
  remoteName = 'Candidato (Aguardando...)';
  micEnabled = true;
  camEnabled = true;
  isRecording = false;
  chatVisible = false;
  private subs = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtcService: WebRTCService,
    private signalingService: SignalingService,
    private recordingService: RecordingService
  ) {}

  ngOnInit() {
    const id = this.route.parent?.snapshot.paramMap.get('id');
    if (id) {
      this.signalingService.connect(id);
      this.webrtcService.getLocalStream().then(stream => this.localStream = stream);

      this.subs.add(this.signalingService.message$.subscribe(msg => {
        if (msg.type === 'user-joined') {
          this.remoteName = 'Carlos Silva';
          // Simulate remote stream from canvas
          this.webrtcService.getLocalStream().then(s => this.remoteStream = s);
        }
      }));
    }
  }

  ngOnDestroy() {
    this.subs.unsubscribe();
  }

  toggleMic() { this.micEnabled = !this.micEnabled; }
  toggleCam() { this.camEnabled = !this.camEnabled; }

  toggleRecording() {
    this.isRecording = !this.isRecording;
    if (this.isRecording && this.localStream) {
      this.recordingService.startRecording(this.localStream);
    } else {
      this.recordingService.stopRecording().subscribe();
    }
  }

  endCall() {
    this.router.navigate(['/interviews']);
  }
}
