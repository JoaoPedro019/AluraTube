import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private peer: any;
  private participants: Participant[] = [];
  private participantUpdate = new Subject<Participant[]>();

  participants$ = this.participantUpdate.asObservable();

  initializePeer(userId: string): void {
    console.log(`Initializing peer for user ${userId}`);
    // Mocking PeerJS behavior
    this.peer = { id: `peer_${userId}` };
  }

  joinRoom(roomId: string, name: string, role: Participant['role']): void {
    const newParticipant: Participant = {
      peerId: `peer_${Math.random()}`,
      userId: `user_${Math.random()}`,
      name: name,
      role: role,
      audioEnabled: true,
      videoEnabled: true,
      connectionQuality: 'EXCELLENT'
    };
    this.participants.push(newParticipant);
    this.participantUpdate.next([...this.participants]);
  }

  toggleAudio(enabled: boolean): void {
    console.log(`Audio enabled: ${enabled}`);
  }

  toggleVideo(enabled: boolean): void {
    console.log(`Video enabled: ${enabled}`);
  }

  leaveRoom(): void {
    this.participants = [];
    this.participantUpdate.next([]);
  }
}
