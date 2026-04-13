import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    return of({
      fullText: 'Olá, bom dia. Vamos começar a entrevista...',
      segments: [
        { speaker: 'INTERVIEWER', text: 'Olá, bom dia.', startTime: 0, endTime: 2, confidence: 0.98 },
        { speaker: 'CANDIDATE', text: 'Bom dia, tudo bem?', startTime: 2.5, endTime: 4, confidence: 0.95 }
      ],
      language: 'pt-BR',
      confidence: 0.96
    });
  }
}
