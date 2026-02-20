import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  private messageSubject = new Subject<any>();
  messages$ = this.messageSubject.asObservable();

  connect(roomId: string) {
    console.log(`Connecting to signaling room: ${roomId}`);
    // Simulated connection
  }

  sendMessage(message: any) {
    console.log('Sending signaling message:', message);
  }

  disconnect() {
    console.log('Disconnecting from signaling');
  }
}
