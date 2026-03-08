import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    return of({
      fullText: 'Hello, how are you today?',
      segments: [
        {
          speaker: 'INTERVIEWER',
          text: 'Hello, how are you today?',
          startTime: 0,
          endTime: 2,
          confidence: 0.95
        },
        {
          speaker: 'CANDIDATE',
          text: 'I am doing well, thank you!',
          startTime: 2.5,
          endTime: 4,
          confidence: 0.98
        }
      ],
      language: 'pt-BR',
      confidence: 0.96
    });
  }
}
