import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  initializePeer(): Observable<string> {
    return of('peer-' + Math.random().toString(36).substr(2, 9));
  }
}
