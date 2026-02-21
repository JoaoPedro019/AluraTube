import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import Peer from 'peerjs';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private peer: Peer | null = null;
  private localStream = new BehaviorSubject<MediaStream | null>(null);

  initializePeer(userId: string) {
    this.peer = new Peer(userId);
    return this.peer;
  }

  async getLocalStream(): Promise<MediaStream> {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    this.localStream.next(stream);
    return stream;
  }

  closeConnection() {
    this.localStream.getValue()?.getTracks().forEach(track => track.stop());
    this.peer?.destroy();
  }
}
