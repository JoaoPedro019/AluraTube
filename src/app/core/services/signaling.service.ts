import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  private socketSubject = new Subject<any>();
  public messages$ = this.socketSubject.asObservable();

  constructor() {}

  connect(roomId: string) {
    console.log(`Connected to signaling room: ${roomId}`);
    // Simulate incoming signals
    setTimeout(() => {
        this.socketSubject.next({ type: 'JOINED', payload: { userId: 'guest-1', name: 'Interviewer Candidate' } });
    }, 2000);
  }

  send(message: any) {
    console.log('Sending signal message:', message);
  }

  disconnect() {
    console.log('Disconnected from signaling');
  }
}
