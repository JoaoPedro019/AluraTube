import { Injectable } from '@angular/core';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebsocketService {
  private stompClient: Client | null = null;
  public updates$ = new Subject<any>();

  connect() {
    const socket = new SockJS('/ws');
    this.stompClient = new Client({
      webSocketFactory: () => socket,
      onConnect: () => {
        this.stompClient?.subscribe('/topic/dashboard', (message) => {
          this.updates$.next(JSON.parse(message.body));
        });
      }
    });
    this.stompClient.activate();
  }

  disconnect() {
    this.stompClient?.deactivate();
  }
}
