import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Recording } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  private mockRecordings: Recording[] = [
    {
      id: 'r1',
      interviewId: '2',
      startedAt: new Date(),
      duration: 1800,
      fileSize: 1024 * 1024 * 50,
      format: 'mp4',
      uploadStatus: 'COMPLETED',
      uploadProgress: 100,
      url: 'https://storage.ciee.org.br/videos/r1.mp4'
    }
  ];

  getRecordings(): Observable<Recording[]> {
    return of(this.mockRecordings);
  }

  startRecording(stream: MediaStream): void {
    console.log('Recording started');
  }

  stopRecording(): Observable<Recording> {
    console.log('Recording stopped');
    return of(this.mockRecordings[0]);
  }
}
