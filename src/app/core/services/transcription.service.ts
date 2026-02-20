import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    const mockTranscription: Transcription = {
      fullText: 'Olá, bom dia. Gostaria de saber mais sobre a vaga de estágio.',
      segments: [
        {
          speaker: 'CANDIDATE',
          text: 'Olá, bom dia. Gostaria de saber mais sobre a vaga de estágio.',
          startTime: 0,
          endTime: 5,
          confidence: 0.98
        },
        {
          speaker: 'INTERVIEWER',
          text: 'Bom dia! Com certeza. A vaga é para desenvolvimento Angular.',
          startTime: 6,
          endTime: 10,
          confidence: 0.99
        }
      ],
      language: 'pt-BR',
      confidence: 0.985
    };
    return of(mockTranscription);
  }
}
