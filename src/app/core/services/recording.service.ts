import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Recording } from '../models/recording.model';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  private isRecordingSource = new BehaviorSubject<boolean>(false);
  isRecording$ = this.isRecordingSource.asObservable();

  startRecording(interviewId: string): void {
    console.log('Started recording interview:', interviewId);
    this.isRecordingSource.next(true);
  }

  stopRecording(): Observable<Recording> {
    console.log('Stopped recording');
    this.isRecordingSource.next(false);
    return of({
      id: 'r1',
      interviewId: '1',
      startedAt: new Date(Date.now() - 3600000),
      endedAt: new Date(),
      duration: 3600,
      fileSize: 1024 * 1024 * 50,
      format: 'mp4',
      uploadStatus: 'COMPLETED',
      uploadProgress: 100,
      url: 'https://storage.example.com/recordings/r1.mp4'
    });
  }
}
