import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  connect(): void {
    console.log('WebSocket connected');
  }

  subscribe(topic: string, callback: (payload: any) => void): void {
    console.log(`Subscribed to topic: ${topic}`);
  }
}
