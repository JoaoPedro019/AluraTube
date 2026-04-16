import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  connect(): void {
    console.log('WebSocket connected');
  }

  subscribe(topic: string, callback: (message: any) => void): void {
    console.log(`Subscribed to ${topic}`);
  }

  send(topic: string, message: any): void {
    console.log(`Sending to ${topic}:`, message);
  }
}
