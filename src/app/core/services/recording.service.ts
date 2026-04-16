import { Injectable } from '@angular/core';
import { Recording } from '../models/recording.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  startRecording(interviewId: string): void {
    console.log('Recording started for interview:', interviewId);
  }

  stopRecording(): Observable<Recording> {
    return of({
      id: 'rec-1',
      interviewId: '1',
      startedAt: new Date(),
      endedAt: new Date(),
      duration: 2700,
      fileSize: 1024 * 1024 * 50,
      format: 'webm',
      uploadStatus: 'COMPLETED',
      uploadProgress: 100,
      url: 'https://example.com/recording.webm'
    });
  }
}
