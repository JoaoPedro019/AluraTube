import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    return of({
      fullText: 'Olá, bom dia. Gostaria de falar sobre minha experiência com Angular...',
      language: 'pt-BR',
      confidence: 0.98,
      segments: [
        {
          speaker: 'CANDIDATE',
          text: 'Olá, bom dia.',
          startTime: 0,
          endTime: 2,
          confidence: 0.99
        },
        {
          speaker: 'INTERVIEWER',
          text: 'Bom dia, pode começar se apresentando.',
          startTime: 2.5,
          endTime: 5,
          confidence: 0.97
        }
      ]
    });
  }
}
