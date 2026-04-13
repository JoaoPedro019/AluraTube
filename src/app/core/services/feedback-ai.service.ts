import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'fb1',
      interviewId,
      transcription: {
        fullText: '...',
        segments: [],
        language: 'pt-BR',
        confidence: 0.95
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 70,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['Angular', 'TypeScript', 'WebRTC'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre RxJS'],
      strengths: ['Boa comunicação', 'Confiança'],
      improvementAreas: ['Conhecimento técnico em back-end'],
      overallScore: 82,
      generatedAt: new Date()
    });
  }
}
