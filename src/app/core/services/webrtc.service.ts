import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private localStream?: MediaStream;
  private participants: Participant[] = [];
  private participantJoined = new Subject<Participant>();
  private participantLeft = new Subject<string>();

  async initializeLocalStream(): Promise<MediaStream> {
    // In a test/mock environment, we create a fake stream if getUserMedia is not available
    try {
      this.localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    } catch (e) {
      this.localStream = this.createMockStream();
    }
    return this.localStream;
  }

  private createMockStream(): MediaStream {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#004a8e';
      ctx.fillRect(0, 0, 640, 480);
      ctx.fillStyle = 'white';
      ctx.font = '30px Arial';
      ctx.fillText('Mock Camera Stream', 150, 240);
    }

    const stream = canvas.captureStream(30);
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const dst = audioCtx.createMediaStreamDestination();
    oscillator.connect(dst);
    oscillator.start();

    const audioTrack = dst.stream.getAudioTracks()[0];
    stream.addTrack(audioTrack);

    return stream;
  }

  joinRoom(roomId: string, userId: string, name: string, role: Participant['role']): Observable<Participant[]> {
    const localParticipant: Participant = {
      peerId: 'local-peer-' + userId,
      userId,
      name,
      role,
      stream: this.localStream,
      audioEnabled: true,
      videoEnabled: true,
      connectionQuality: 'EXCELLENT'
    };
    this.participants = [localParticipant];

    // Simulate remote participant joining after 2 seconds
    setTimeout(() => {
      const remoteParticipant: Participant = {
        peerId: 'remote-peer-' + (role === 'INTERVIEWER' ? 'c1' : 'i1'),
        userId: role === 'INTERVIEWER' ? 'c1' : 'i1',
        name: role === 'INTERVIEWER' ? 'João Silva' : 'Ana Souza',
        role: role === 'INTERVIEWER' ? 'CANDIDATE' : 'INTERVIEWER',
        stream: this.createMockStream(),
        audioEnabled: true,
        videoEnabled: true,
        connectionQuality: 'GOOD'
      };
      this.participants.push(remoteParticipant);
      this.participantJoined.next(remoteParticipant);
    }, 2000);

    return of(this.participants);
  }

  onParticipantJoined(): Observable<Participant> {
    return this.participantJoined.asObservable();
  }

  onParticipantLeft(): Observable<string> {
    return this.participantLeft.asObservable();
  }

  toggleAudio(enabled: boolean): void {
    if (this.localStream) {
      this.localStream.getAudioTracks().forEach(track => track.enabled = enabled);
    }
  }

  toggleVideo(enabled: boolean): void {
    if (this.localStream) {
      this.localStream.getVideoTracks().forEach(track => track.enabled = enabled);
    }
  }

  disconnect(): void {
    if (this.localStream) {
      this.localStream.getTracks().forEach(track => track.stop());
    }
    this.participants = [];
  }
}
