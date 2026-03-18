import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    return of({
      fullText: 'Olá, sou o candidato e gostaria de falar sobre minha experiência.',
      segments: [
        { speaker: 'CANDIDATE', text: 'Olá, sou o candidato e gostaria de falar sobre minha experiência.', startTime: 0, endTime: 5, confidence: 0.98 }
      ],
      language: 'pt-BR',
      confidence: 0.95
    });
  }
}
