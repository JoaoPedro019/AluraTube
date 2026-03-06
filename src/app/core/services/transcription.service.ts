import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    return of({
      fullText: 'Olá, gostaria de saber mais sobre a vaga de estágio no CIEE. Me considero uma pessoa muito proativa e focada.',
      segments: [
        {
          speaker: 'INTERVIEWER',
          text: 'Olá, fale um pouco sobre você.',
          startTime: 0,
          endTime: 5,
          confidence: 0.98
        },
        {
          speaker: 'CANDIDATE',
          text: 'Olá, me chamo João e me considero uma pessoa muito proativa e focada.',
          startTime: 5,
          endTime: 12,
          confidence: 0.95
        }
      ],
      language: 'pt-BR',
      confidence: 0.96
    });
  }
}
