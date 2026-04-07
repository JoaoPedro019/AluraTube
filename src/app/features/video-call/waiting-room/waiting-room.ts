import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { VideoPlayerComponent } from '../../../shared/components/video-player/video-player';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { InterviewService } from '../../../core/services/interview.service';
import { Interview } from '../../../core/models/interview.model';

@Component({
  selector: 'app-waiting-room',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule, VideoPlayerComponent],
  template: `
    <div class="flex flex-column align-items-center justify-content-center h-full p-4">
      <p-card header="Sala de Espera" class="w-full md:w-8 lg:w-6 text-center">
        <div class="mb-4">
          <app-video-player [stream]="localStream" name="Você (Preview)" [muted]="true" />
        </div>
        <div class="flex flex-column gap-3 mb-4">
          <h2 class="m-0">{{ interview?.candidateName }}</h2>
          <p class="text-600 m-0">Início: {{ interview?.scheduledAt | date:'short' }}</p>
        </div>
        <div class="flex justify-content-center gap-3">
          <p-button icon="pi pi-microphone" [rounded]="true" [text]="!micEnabled" [severity]="micEnabled ? 'primary' : 'danger'" (onClick)="micEnabled = !micEnabled" />
          <p-button icon="pi pi-video" [rounded]="true" [text]="!camEnabled" [severity]="camEnabled ? 'primary' : 'danger'" (onClick)="camEnabled = !camEnabled" />
          <p-button label="Entrar na Entrevista" icon="pi pi-sign-in" severity="success" (onClick)="enterCall()" />
        </div>
      </p-card>
    </div>
  `
})
export class WaitingRoomComponent implements OnInit {
  interview?: Interview;
  localStream?: MediaStream;
  micEnabled = true;
  camEnabled = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webrtcService: WebRTCService,
    private interviewService: InterviewService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.interviewService.getInterviewById(id).subscribe(i => this.interview = i);
    }
    this.webrtcService.getLocalStream().then(stream => this.localStream = stream);
  }

  enterCall() {
    this.router.navigate(['room'], { relativeTo: this.route });
  }
}
