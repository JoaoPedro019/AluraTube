import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  private socket: Socket | null = null;
  public message$ = new Subject<any>();

  connect(roomId: string) {
    // Mock connecting to a signaling server
    console.log('Connecting to signaling for room:', roomId);
    // In a real scenario: this.socket = io('http://localhost:3000');
  }

  emit(event: string, data: any) {
    console.log('Emitting event:', event, data);
  }

  disconnect() {
    this.socket?.disconnect();
  }
}
