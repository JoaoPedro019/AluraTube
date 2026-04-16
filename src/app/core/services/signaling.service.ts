import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  connect(roomId: string): void {
    console.log('Connected to signaling for room:', roomId);
  }

  disconnect(): void {
    console.log('Disconnected from signaling');
  }

  emit(event: string, data: any): void {
    console.log(`Signaling event: ${event}`, data);
  }
}
