import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  connect(topic: string): Observable<void> {
    console.log('Connected to WebSocket topic:', topic);
    return of(undefined);
  }
}
