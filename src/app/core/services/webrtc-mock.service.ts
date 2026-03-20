import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  initializePeer() {
    console.log('Mock PeerJS initialized');
  }
}

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  startRecording() {
    console.log('Mock Recording started');
  }
  stopRecording() {
    console.log('Mock Recording stopped');
  }
}

@Injectable({
  providedIn: 'root'
})
export class SignalingService {
  connect(roomId: string) {
    console.log(`Mock Signaling connected to room ${roomId}`);
  }
}

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  connect() {
    console.log('Mock WebSocket connected');
  }
}
