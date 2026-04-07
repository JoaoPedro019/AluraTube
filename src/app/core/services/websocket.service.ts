import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private dashboardUpdateSource = new Subject<any>();
  dashboardUpdates$ = this.dashboardUpdateSource.asObservable();

  connect(userId: string): void {
    console.log(`Websocket connected for user ${userId}`);
    // Simulate periodic updates
    setInterval(() => {
      this.dashboardUpdateSource.next({
        type: 'DASHBOARD_UPDATE',
        payload: { timestamp: new Date() }
      });
    }, 10000);
  }

  subscribeToTopic(topic: string): Observable<any> {
    console.log(`Subscribed to topic: ${topic}`);
    return this.dashboardUpdates$;
  }
}
