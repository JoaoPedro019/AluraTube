import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private dashboardUpdatesSubject = new Subject<any>();
  dashboardUpdates$ = this.dashboardUpdatesSubject.asObservable();

  connect() {
    console.log('Connecting to WebSocket via SockJS + STOMP');
  }

  subscribeToTopic(topic: string): Observable<any> {
    console.log(`Subscribing to topic: ${topic}`);
    return this.dashboardUpdatesSubject.asObservable();
  }

  disconnect() {
    console.log('Disconnecting WebSocket');
  }
}
