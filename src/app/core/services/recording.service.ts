import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  startRecording(): void {
    console.log('Mock: Início de gravação');
  }

  stopRecording(): void {
    console.log('Mock: Fim de gravação');
  }
}
