import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { Transcription, AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class TranscriptionService {
  getTranscription(interviewId: string): Observable<Transcription> {
    return of({
      fullText: 'Olá, boa tarde. Gostaria de falar sobre minha experiência...',
      segments: [
        { speaker: 'CANDIDATE', text: 'Olá, boa tarde.', startTime: 0, endTime: 2, confidence: 0.99 },
        { speaker: 'INTERVIEWER', text: 'Boa tarde, João.', startTime: 2, endTime: 4, confidence: 0.98 }
      ],
      language: 'pt-BR',
      confidence: 0.95
    });
  }
}

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'af1',
      interviewId: interviewId,
      transcription: { fullText: '', segments: [], language: 'pt-BR', confidence: 0.95 },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 70,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['Angular', 'RxJS', 'Teamwork'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre concorrência no Java.'],
      strengths: ['Ótima comunicação', 'Conhecimento sólido de Frontend'],
      improvementAreas: ['Backend complexo'],
      overallScore: 82,
      generatedAt: new Date()
    });
  }
}
