import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { Recording } from '../models/recording.model';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  private isRecording = new BehaviorSubject<boolean>(false);
  private currentRecording?: Recording;

  startRecording(interviewId: string): Observable<void> {
    this.isRecording.next(true);
    this.currentRecording = {
      id: Math.random().toString(36).substring(7),
      interviewId,
      startedAt: new Date(),
      duration: 0,
      fileSize: 0,
      format: 'webm',
      uploadStatus: 'UPLOADING',
      uploadProgress: 0
    };
    return of(void 0);
  }

  stopRecording(): Observable<Recording> {
    this.isRecording.next(false);
    if (this.currentRecording) {
      this.currentRecording.endedAt = new Date();
      this.currentRecording.duration = Math.floor((this.currentRecording.endedAt.getTime() - this.currentRecording.startedAt.getTime()) / 1000);
      this.currentRecording.fileSize = 1024 * 1024 * 5; // Mock 5MB
      this.currentRecording.uploadStatus = 'COMPLETED';
      this.currentRecording.uploadProgress = 100;
      this.currentRecording.url = 'https://example.com/recording-' + this.currentRecording.id + '.webm';
    }
    return of(this.currentRecording as Recording);
  }

  getRecordingStatus(): Observable<boolean> {
    return this.isRecording.asObservable();
  }

  getRecordingsByInterviewId(interviewId: string): Observable<Recording[]> {
    if (this.currentRecording && this.currentRecording.interviewId === interviewId) {
      return of([this.currentRecording]);
    }
    return of([]);
  }
}
