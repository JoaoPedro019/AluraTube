import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  connect(roomId: string): void {
    console.log('Connecting to signaling room:', roomId);
  }

  disconnect(): void {
    console.log('Disconnecting from signaling');
  }
}
