import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private participantsSubject = new BehaviorSubject<Participant[]>([]);
  participants$ = this.participantsSubject.asObservable();

  initializePeer(userId: string): Promise<string> {
    console.log('Initializing Peer for user:', userId);
    return Promise.resolve(`peer-${userId}-${Math.random().toString(36).substr(2, 5)}`);
  }

  async mockLocalStream(): Promise<MediaStream> {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d')!;

    // Simulate some movement
    setInterval(() => {
        ctx.fillStyle = `hsl(${Date.now() % 360}, 70%, 50%)`;
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = 'white';
        ctx.font = '30px Arial';
        ctx.fillText('Mock Camera Stream', 150, 240);
    }, 100);

    return (canvas as any).captureStream(30);
  }

  joinRoom(roomId: string, localParticipant: Participant): void {
    this.participantsSubject.next([localParticipant]);
    // Simulate another participant joining after 2 seconds
    setTimeout(() => {
        const remoteParticipant: Participant = {
            peerId: 'peer-remote',
            userId: 'remote-1',
            name: 'Entrevistador Mock',
            role: 'INTERVIEWER',
            audioEnabled: true,
            videoEnabled: true,
            connectionQuality: 'EXCELLENT'
        };
        this.participantsSubject.next([...this.participantsSubject.value, remoteParticipant]);
    }, 2000);
  }

  leaveRoom(): void {
    this.participantsSubject.next([]);
  }
}
