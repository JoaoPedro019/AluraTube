import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebRtcService {
  initializePeer(): string {
    return 'mock-peer-id-' + Math.random().toString(36).substr(2, 5);
  }
}
