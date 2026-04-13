import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private messageSubject = new Subject<any>();

  connect(): void {
    console.log('Connecting to WebSocket...');
  }

  watch(topic: string): Observable<any> {
    console.log('Watching topic:', topic);
    return this.messageSubject.asObservable();
  }

  send(topic: string, message: any): void {
    console.log('Sending message to', topic, message);
  }
}
