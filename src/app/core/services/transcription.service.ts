import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { Transcription } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    const mockTranscription: Transcription = {
        fullText: 'Olá, obrigado pela oportunidade. Estou animado para falar sobre meu interesse na vaga de estágio no CIEE.',
        segments: [
            { speaker: 'INTERVIEWER', text: 'Olá, tudo bem? Vamos começar?', startTime: 0, endTime: 3.5, confidence: 0.98 },
            { speaker: 'CANDIDATE', text: 'Olá, tudo bem! Sim, vamos.', startTime: 4, endTime: 6.5, confidence: 0.97 },
            { speaker: 'CANDIDATE', text: 'Estou muito interessado nesta posição pois acredito que o CIEE é uma instituição incrível.', startTime: 7, endTime: 12.5, confidence: 0.99 }
        ],
        language: 'pt-BR',
        confidence: 0.98
    };
    return of(mockTranscription);
  }
}
