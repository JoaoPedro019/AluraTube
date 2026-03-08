import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Recording } from '../models/recording.model';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  private recordings: Recording[] = [];
  private recordingInProgress = new BehaviorSubject<boolean>(false);

  recordingInProgress$ = this.recordingInProgress.asObservable();

  startRecording(interviewId: string): void {
    console.log(`Starting recording for interview ${interviewId}`);
    this.recordingInProgress.next(true);
  }

  stopRecording(interviewId: string): Observable<Recording> {
    console.log(`Stopping recording for interview ${interviewId}`);
    this.recordingInProgress.next(false);
    const newRecording: Recording = {
      id: Math.random().toString(36).substr(2, 9),
      interviewId: interviewId,
      startedAt: new Date(Date.now() - 30 * 60 * 1000),
      endedAt: new Date(),
      duration: 1800,
      fileSize: 15000000,
      format: 'webm',
      uploadStatus: 'COMPLETED',
      uploadProgress: 100,
      url: 'https://example.com/video.webm'
    };
    this.recordings.push(newRecording);
    return of(newRecording);
  }

  getRecordings(): Observable<Recording[]> {
    return of(this.recordings);
  }

  getRecordingByInterviewId(interviewId: string): Observable<Recording | undefined> {
    return of(this.recordings.find(r => r.interviewId === interviewId));
  }
}
