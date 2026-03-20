import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { VideoPlayerComponent } from '../../../shared/components/video-player.component';
import { PermissionCheckerComponent } from '../../../shared/components/permission-checker.component';
import { ConnectionStatusComponent } from '../../../shared/components/connection-status.component';
import { CountdownTimerComponent } from '../../../shared/components/countdown-timer.component';
import { AudioVisualizerComponent } from '../../../shared/components/audio-visualizer.component';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    VideoPlayerComponent,
    PermissionCheckerComponent,
    ConnectionStatusComponent,
    CountdownTimerComponent,
    AudioVisualizerComponent
  ],
  template: `
    <div class="h-full flex flex-column gap-3">
      <div class="flex justify-content-between align-items-center bg-gray-900 text-white p-3 border-round shadow-2">
        <div class="flex align-items-center gap-3">
          <i class="pi pi-video text-2xl text-primary"></i>
          <div>
            <h3 class="m-0">Entrevista Técnica - João Silva</h3>
            <app-connection-status quality="EXCELLENT"></app-connection-status>
          </div>
        </div>
        <div class="flex align-items-center gap-4">
          <app-countdown-timer [seconds]="2700"></app-countdown-timer>
          <p-button label="Encerrar" icon="pi pi-phone" severity="danger" (onClick)="exit()"></p-button>
        </div>
      </div>

      <div class="flex-1 grid gap-3 m-0">
        <div class="col-12 md:col-6 p-0">
          <app-video-player label="Recrutador (Você)" [stream]="null"></app-video-player>
          <div class="mt-2 flex gap-2">
             <app-audio-visualizer [active]="true"></app-audio-visualizer>
          </div>
        </div>
        <div class="col-12 md:col-6 p-0">
          <app-video-player label="João Silva" [stream]="null"></app-video-player>
          <div class="mt-2 flex gap-2">
             <app-audio-visualizer [active]="false"></app-audio-visualizer>
          </div>
        </div>
      </div>

      <div class="bg-gray-900 p-3 border-round flex justify-content-center gap-3">
        <p-button icon="pi pi-microphone" [rounded]="true" severity="secondary"></p-button>
        <p-button icon="pi pi-video" [rounded]="true" severity="secondary"></p-button>
        <p-button icon="pi pi-desktop" [rounded]="true" severity="secondary"></p-button>
        <p-button icon="pi pi-record" label="Gravar" severity="help"></p-button>
      </div>
    </div>
  `
})
export class CallRoomComponent {
  constructor(private router: Router) {}
  exit() {
    this.router.navigate(['/interviews']);
  }
}
