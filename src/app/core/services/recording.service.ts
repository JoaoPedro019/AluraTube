import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Recording } from '../models/recording.model';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  startRecording(interviewId: string): void {
    console.log('Recording started for interview:', interviewId);
  }

  stopRecording(): Observable<Recording> {
    console.log('Recording stopped');
    return of({
      id: 'rec1',
      interviewId: '1',
      startedAt: new Date(),
      duration: 120,
      fileSize: 1024 * 1024 * 5,
      format: 'webm',
      uploadStatus: 'COMPLETED',
      uploadProgress: 100,
      url: 'https://example.com/video.webm'
    });
  }
}
