import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { Recording } from '../models/recording.model';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  private isRecording: boolean = false;
  private recordingStart: Date | null = null;

  startRecording(): Observable<void> {
    this.isRecording = true;
    this.recordingStart = new Date();
    console.log('Recording started');
    return of(undefined);
  }

  stopRecording(): Observable<Recording> {
    this.isRecording = false;
    const endedAt = new Date();
    const duration = (endedAt.getTime() - (this.recordingStart?.getTime() || 0)) / 1000;

    const mockRecording: Recording = {
        id: 'rec-' + Math.random().toString(36).substr(2, 9),
        interviewId: '1',
        startedAt: this.recordingStart!,
        endedAt,
        duration,
        fileSize: 1024 * 1024 * 5, // 5MB mock
        format: 'webm',
        uploadStatus: 'COMPLETED',
        uploadProgress: 100,
        url: 'https://example.com/recordings/mock.webm'
    };

    console.log('Recording stopped', mockRecording);
    return of(mockRecording);
  }

  getRecordings(interviewId: string): Observable<Recording[]> {
    return of([]);
  }
}
