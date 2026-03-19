import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  connect(roomId: string): Observable<void> {
    console.log('Connected to signaling for room:', roomId);
    return of(undefined);
  }
}
