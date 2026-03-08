import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  private events = new Subject<any>();

  events$ = this.events.asObservable();

  connect(roomId: string): void {
    console.log(`Connecting to signaling server for room ${roomId}`);
    // Simulate events
    this.events.next({ type: 'CONNECTED', data: roomId });
  }

  send(event: any): void {
    console.log(`Sending signaling event: ${event.type}`);
  }

  disconnect(): void {
    console.log(`Disconnecting from signaling server`);
  }
}
