import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private localStreamSubject = new Subject<MediaStream>();
  private remoteStreamSubject = new Subject<MediaStream>();
  private participantsSubject = new Subject<Participant[]>();

  localStream$ = this.localStreamSubject.asObservable();
  remoteStream$ = this.remoteStreamSubject.asObservable();
  participants$ = this.participantsSubject.asObservable();

  initializePeer(userId: string): void {
    console.log(`Initializing peer for user ${userId}`);
    // Simulate getting media
    this.getMockMediaStream().then(stream => {
        this.localStreamSubject.next(stream);
    });
  }

  private async getMockMediaStream(): Promise<MediaStream> {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d')!;

    // Animate something
    setInterval(() => {
        ctx.fillStyle = `hsl(${Date.now() % 360}, 50%, 50%)`;
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = 'white';
        ctx.font = '30px Arial';
        ctx.fillText('Mock Stream ' + new Date().toLocaleTimeString(), 100, 240);
    }, 1000 / 30);

    return (canvas as any).captureStream(30);
  }
}
