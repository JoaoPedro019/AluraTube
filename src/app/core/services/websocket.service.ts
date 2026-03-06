import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private messageSource = new Subject<any>();
  messages$ = this.messageSource.asObservable();

  connect(topic: string): void {
    console.log('Connecting to WebSocket topic:', topic);
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
      this.messageSource.next({
        type: 'UPDATE',
        timestamp: new Date(),
        data: { newValue: Math.random() * 100 }
      });
    }, 30000);
  }

  sendMessage(topic: string, message: any): void {
    console.log('Sending message to', topic, ':', message);
  }

  disconnect(): void {
    console.log('Disconnecting from WebSocket');
  }
}
