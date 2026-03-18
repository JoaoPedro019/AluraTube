import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  startRecording(): void {
    console.log('Recording started');
  }

  stopRecording(): void {
    console.log('Recording stopped');
  }

  uploadRecording(interviewId: string, blob: Blob): void {
    console.log(`Uploading recording for interview ${interviewId}`);
  }
}
