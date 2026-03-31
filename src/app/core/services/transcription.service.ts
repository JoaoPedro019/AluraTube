import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  private mockTranscription: Transcription = {
    fullText: 'Olá, bom dia! É um prazer falar com vocês. Meu nome é João Silva e estou me candidatando para a vaga de desenvolvedor júnior. Tenho experiência com Angular e Spring Boot.',
    segments: [
      {
        speaker: 'INTERVIEWER',
        text: 'Olá, João! Tudo bem? Podemos começar a entrevista?',
        startTime: 0,
        endTime: 5,
        confidence: 0.98
      },
      {
        speaker: 'CANDIDATE',
        text: 'Olá, bom dia! Sim, claro. É um prazer falar com vocês.',
        startTime: 6,
        endTime: 12,
        confidence: 0.95
      },
      {
        speaker: 'CANDIDATE',
        text: 'Meu nome é João Silva e estou me candidatando para a vaga de desenvolvedor júnior. Tenho experiência com Angular e Spring Boot.',
        startTime: 13,
        endTime: 25,
        confidence: 0.97
      }
    ],
    language: 'pt-BR',
    confidence: 0.96
  };

  getTranscriptionByInterviewId(interviewId: string): Observable<Transcription> {
    return of(this.mockTranscription);
  }
}
