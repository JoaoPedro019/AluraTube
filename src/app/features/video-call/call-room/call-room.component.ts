import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { WebRTCService } from '../../../core/services/webrtc.service';
import { VideoGridComponent } from '../video-grid/video-grid.component';
import { CallControlsComponent } from '../call-controls/call-controls.component';
import { ChatPanelComponent } from '../chat-panel/chat-panel.component';

@Component({
  selector: 'app-call-room',
  standalone: true,
  imports: [CommonModule, VideoGridComponent, CallControlsComponent, ChatPanelComponent],
  template: `
    <div class="call-room-layout">
      <div class="main-session">
        <app-video-grid [participants]="participants$ | async"></app-video-grid>
        <app-call-controls (onHangup)="leaveCall()"></app-call-controls>
      </div>
      <app-chat-panel class="chat-sidebar"></app-chat-panel>
    </div>
  `,
  styles: [`
    .call-room-layout {
      display: grid;
      grid-template-columns: 1fr 300px;
      height: calc(100vh - 60px - 4rem); /* shell header and padding */
      gap: 1rem;
      background: #1a1a1a;
      border-radius: 12px;
      padding: 1rem;
      overflow: hidden;
    }
    .main-session {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      position: relative;
    }
    .chat-sidebar {
      background: #2a2a2a;
      border-radius: 8px;
    }
  `]
})
export class CallRoomComponent implements OnInit, OnDestroy {
  private webrtcService = inject(WebRTCService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  participants$ = this.webrtcService.participants$;
  interviewId: string = '';

  ngOnInit() {
    this.interviewId = this.route.snapshot.paramMap.get('id') || '';
    this.webrtcService.initializePeer('user-1').then(() => {
      this.webrtcService.connectToPeer('peer-interviewer', 'Ana Recrutadora', 'INTERVIEWER');
    });
  }

  leaveCall() {
    this.webrtcService.disconnect();
    this.router.navigate(['/interviews']);
  }

  ngOnDestroy() {
    this.webrtcService.disconnect();
  }
}
