import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  connect(roomId: string): void {
    console.log(`Signaling service connected to room ${roomId}`);
  }

  disconnect(): void {
    console.log('Signaling service disconnected');
  }
}
