import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private dashboardUpdates = new Subject<any>();
  private notificationUpdates = new Subject<any>();

  connect(): void {
    console.log('Connected to mock WebSocket');
    // Simulate real-time dashboard updates every 15 seconds
    setInterval(() => {
      this.dashboardUpdates.next({
        type: 'DASHBOARD_UPDATE',
        timestamp: new Date(),
        updatedMetric: 'totalFeedbacks',
        value: 154 + Math.floor(Math.random() * 5)
      });
    }, 15000);

    // Simulate in-app notification every 30 seconds
    setInterval(() => {
      this.notificationUpdates.next({
        type: 'NEW_FEEDBACK',
        message: 'Você recebeu um novo feedback de Supervisor Ana'
      });
    }, 30000);
  }

  getDashboardUpdates(): Observable<any> {
    return this.dashboardUpdates.asObservable();
  }

  getNotificationUpdates(): Observable<any> {
    return this.notificationUpdates.asObservable();
  }

  disconnect(): void {
    console.log('Disconnected from mock WebSocket');
  }
}
