import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Participant } from '../models/participant.model';

// Declaring PeerJS to avoid TypeScript errors if types are not fully loaded
declare var Peer: any;

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private peer: any;
  private localStream: MediaStream | null = null;
  private participantsSubject = new BehaviorSubject<Participant[]>([]);
  public participants$ = this.participantsSubject.asObservable();

  constructor() {}

  async initializePeer(userId: string): Promise<string> {
    // In a real scenario, we'd use PeerJS. For mock, we just simulate.
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log(`Peer initialized for user ${userId}`);
        resolve(`peer-${userId}-${Math.random().toString(36).substr(2, 5)}`);
      }, 500);
    });
  }

  async getLocalStream(): Promise<MediaStream> {
    if (this.localStream) return this.localStream;

    // Mocking media stream
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, 640, 480);
    }
    this.localStream = (canvas as any).captureStream(30);
    return this.localStream!;
  }

  joinRoom(roomId: string, participant: Participant) {
    const current = this.participantsSubject.value;
    this.participantsSubject.next([...current, participant]);
  }

  leaveRoom() {
    this.participantsSubject.next([]);
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
    }
  }

  toggleAudio(enabled: boolean) {
    if (this.localStream) {
      this.localStream.getAudioTracks().forEach(t => t.enabled = enabled);
    }
  }

  toggleVideo(enabled: boolean) {
    if (this.localStream) {
      this.localStream.getVideoTracks().forEach(t => t.enabled = enabled);
    }
  }
}
