import { Injectable } from '@angular/core';
import RecordRTC from 'recordrtc';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  private recorder: RecordRTC | null = null;

  startRecording(stream: MediaStream) {
    this.recorder = new RecordRTC(stream, { type: 'video' });
    this.recorder.startRecording();
  }

  async stopRecording(): Promise<Blob> {
    return new Promise((resolve) => {
      this.recorder?.stopRecording(() => {
        const blob = this.recorder?.getBlob();
        resolve(blob!);
      });
    });
  }
}
