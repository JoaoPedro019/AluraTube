import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  private messageSource = new Subject<{ type: string; from: string; payload: any }>();
  message$ = this.messageSource.asObservable();

  connect(roomId: string): void {
    console.log(`Connected to room: ${roomId}`);
    // Simulating another user joining after 3 seconds
    setTimeout(() => {
      this.messageSource.next({
        type: 'user-joined',
        from: 'other-user-123',
        payload: { peerId: 'peer_abc_789' }
      });
    }, 3000);
  }

  sendMessage(type: string, to: string, payload: any): void {
    console.log(`Sending ${type} to ${to}:`, payload);
  }
}
