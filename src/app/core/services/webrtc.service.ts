import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private localStreamSource = new BehaviorSubject<MediaStream | null>(null);
  localStream$ = this.localStreamSource.asObservable();

  async initializePeer(userId: string): Promise<string> {
    console.log('Peer initialized for user:', userId);
    return `peer-${userId}-${Math.random().toString(36).substr(2, 9)}`;
  }

  async getLocalStream(audio: boolean, video: boolean): Promise<MediaStream> {
    // In a real environment, we would use navigator.mediaDevices.getUserMedia
    // For mock purposes, we create an empty stream if possible or just log
    console.log('Getting local stream: audio=', audio, 'video=', video);
    const mockStream = new MediaStream();
    this.localStreamSource.next(mockStream);
    return mockStream;
  }

  connectToPeer(peerId: string): Observable<Participant> {
    return of({
      peerId,
      userId: 'remote-user',
      name: 'Remote Participant',
      role: 'CANDIDATE',
      audioEnabled: true,
      videoEnabled: true,
      connectionQuality: 'EXCELLENT'
    });
  }
}
