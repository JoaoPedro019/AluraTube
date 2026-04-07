import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private localStreamSource = new Subject<MediaStream>();
  localStream$ = this.localStreamSource.asObservable();

  initializePeer(userId: string): Promise<string> {
    return Promise.resolve(`peer_${userId}_${Math.random().toString(36).substr(2, 5)}`);
  }

  async getLocalStream(): Promise<MediaStream> {
    if (typeof document === 'undefined') return {} as MediaStream;
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d')!;

    // Simulate some video
    setInterval(() => {
      ctx.fillStyle = '#' + Math.floor(Math.random()*16777215).toString(16);
      ctx.fillRect(0, 0, 640, 480);
      ctx.fillStyle = 'white';
      ctx.font = '30px Arial';
      ctx.fillText('Mock Camera: ' + new Date().toLocaleTimeString(), 50, 240);
    }, 100);

    const stream = (canvas as any).captureStream(30);
    this.localStreamSource.next(stream);
    return stream;
  }

  callPeer(peerId: string, stream: MediaStream): any {
    console.log(`Calling peer: ${peerId}`);
    return {};
  }
}
