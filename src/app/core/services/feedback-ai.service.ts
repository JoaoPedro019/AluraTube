import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/all.models';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    const feedback: AIFeedback = {
      id: 'ai-f1',
      interviewId: interviewId,
      transcription: {
        fullText: 'Simulado de entrevista.',
        segments: [],
        language: 'pt-BR',
        confidence: 0.95
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 70,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['reatividade', 'angular', 'peerjs'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre RxJS.'],
      strengths: ['Boa comunicação.', 'Confiança.'],
      improvementAreas: ['Conhecimento técnico em back-end.'],
      overallScore: 82,
      generatedAt: new Date()
    };
    return of(feedback);
  }
}
