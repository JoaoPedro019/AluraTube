import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  private mockTranscription: Transcription = {
    fullText: 'Olá, bom dia! Gostaria de falar sobre minha experiência com desenvolvimento Front-end.',
    language: 'pt-BR',
    confidence: 0.98,
    segments: [
      {
        speaker: 'INTERVIEWER',
        text: 'Olá! Pode começar falando da sua experiência.',
        startTime: 0,
        endTime: 5,
        confidence: 0.99
      },
      {
        speaker: 'CANDIDATE',
        text: 'Eu trabalho com Angular há 3 anos e tenho focado em acessibilidade e performance.',
        startTime: 6,
        endTime: 15,
        confidence: 0.97
      }
    ]
  };

  getTranscriptionByInterviewId(interviewId: string): Observable<Transcription> {
    return of(this.mockTranscription);
  }
}
