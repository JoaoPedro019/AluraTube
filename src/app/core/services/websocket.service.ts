import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private messagesSubject = new Subject<any>();
  public messages$ = this.messagesSubject.asObservable();

  constructor() {}

  connect(endpoint: string) {
    console.log(`Connected to websocket at: ${endpoint}`);
    // Simulate periodic metrics updates for dashboard
    setInterval(() => {
        this.messagesSubject.next({ type: 'DASHBOARD_UPDATE', payload: { newFeedbacks: Math.floor(Math.random() * 5) } });
    }, 10000);
  }

  subscribe(topic: string, callback: (msg: any) => void) {
    console.log(`Subscribed to topic: ${topic}`);
    this.messages$.subscribe(msg => {
      if (msg.topic === topic) {
        callback(msg.payload);
      }
    });
  }

  send(topic: string, payload: any) {
    console.log(`Sending to ${topic}:`, payload);
  }

  disconnect() {
    console.log('Disconnected from websocket');
  }
}
