import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RecordingService {
  startRecording(): Observable<void> {
    console.log('Recording started');
    return of(undefined);
  }

  stopRecording(): Observable<string> {
    console.log('Recording stopped');
    return of('recording-' + Date.now() + '.webm');
  }
}
