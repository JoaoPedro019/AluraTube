import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private participantsSubject = new BehaviorSubject<Participant[]>([]);
  participants$ = this.participantsSubject.asObservable();

  private localStream: MediaStream | null = null;

  async initializePeer(userId: string): Promise<string> {
    console.log(`Initializing Peer for user: ${userId}`);
    return `peer-${userId}-${Math.random().toString(36).substr(2, 5)}`;
  }

  async startLocalStream(): Promise<MediaStream> {
    // Mocking media stream for the environment
    this.localStream = new MediaStream();
    return this.localStream;
  }

  connectToPeer(peerId: string, name: string, role: Participant['role']) {
    const current = this.participantsSubject.value;
    const newParticipant: Participant = {
      peerId,
      userId: peerId.split('-')[1],
      name,
      role,
      audioEnabled: true,
      videoEnabled: true,
      connectionQuality: 'EXCELLENT'
    };
    this.participantsSubject.next([...current, newParticipant]);
  }

  disconnect() {
    this.participantsSubject.next([]);
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
      this.localStream = null;
    }
  }

  toggleAudio(enabled: boolean) {
    console.log(`Audio enabled: ${enabled}`);
  }

  toggleVideo(enabled: boolean) {
    console.log(`Video enabled: ${enabled}`);
  }
}
