import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Transcription } from '../models/all.models';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    const transcription: Transcription = {
      fullText: 'Olá, bom dia! Como você está? Eu estou bem, obrigado.',
      language: 'pt-BR',
      confidence: 0.98,
      segments: [
        { speaker: 'INTERVIEWER', text: 'Olá, bom dia!', startTime: 0, endTime: 1.5, confidence: 0.99 },
        { speaker: 'CANDIDATE', text: 'Como você está? Eu estou bem, obrigado.', startTime: 2, endTime: 5.5, confidence: 0.97 }
      ]
    };
    return of(transcription);
  }
}
