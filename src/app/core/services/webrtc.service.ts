import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Participant } from '../models/participant.model';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  private localStreamSubject = new BehaviorSubject<MediaStream | null>(null);
  localStream$ = this.localStreamSubject.asObservable();

  async initializePeer(): Promise<string> {
    console.log('Initializing PeerJS...');
    return 'mock-peer-id-' + Math.random().toString(36).substr(2, 5);
  }

  async getLocalStream(): Promise<MediaStream> {
    // In environments without camera, simulate it
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, 640, 480);
        ctx.fillStyle = 'white';
        ctx.fillText('Mock Camera', 300, 240);
    }

    const stream = canvas.captureStream(30);
    this.localStreamSubject.next(stream);
    return stream;
  }
}
