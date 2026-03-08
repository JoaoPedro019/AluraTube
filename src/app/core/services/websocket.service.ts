import { Injectable } from '@angular/core';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private messages = new Subject<any>();

  messages$ = this.messages.asObservable();

  connect(topic: string): void {
    console.log(`Connecting to WebSocket topic: ${topic}`);
    // Simulate real-time updates
    setInterval(() => {
      this.messages.next({ topic, data: { time: new Date() } });
    }, 10000);
  }

  send(topic: string, message: any): void {
    console.log(`Sending WebSocket message to ${topic}: ${JSON.stringify(message)}`);
  }

  disconnect(): void {
    console.log(`Disconnecting from WebSocket server`);
  }
}
