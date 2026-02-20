import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay } from 'rxjs';
import { Recording } from '../models/recording.model';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  private recordingStatusSubject = new BehaviorSubject<'IDLE' | 'RECORDING' | 'PAUSED' | 'UPLOADING'>('IDLE');
  status$ = this.recordingStatusSubject.asObservable();

  startRecording(interviewId: string): void {
    console.log(`Starting recording for interview: ${interviewId}`);
    this.recordingStatusSubject.next('RECORDING');
  }

  stopRecording(): Observable<Recording> {
    this.recordingStatusSubject.next('UPLOADING');
    const mockRecording: Recording = {
      id: 'rec1',
      interviewId: '1',
      startedAt: new Date(),
      endedAt: new Date(),
      duration: 300,
      fileSize: 10485760,
      format: 'webm',
      uploadStatus: 'COMPLETED',
      uploadProgress: 100,
      url: 'https://storage.example.com/videos/rec1.webm'
    };
    return of(mockRecording);
  }
}
