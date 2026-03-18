import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'ai-f-1',
      interviewId: interviewId,
      transcription: { fullText: '', segments: [], language: 'pt-BR', confidence: 0.9 },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 70,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['Angular', 'WebRTC', 'RxJS'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre arquitetura de sistemas'],
      strengths: ['Boa comunicação', 'Confiança'],
      improvementAreas: ['Domínio técnico em Java'],
      overallScore: 82,
      generatedAt: new Date()
    });
  }
}
