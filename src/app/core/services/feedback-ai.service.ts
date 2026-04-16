import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'aif-1',
      interviewId: interviewId,
      transcription: {
        fullText: '...',
        segments: [],
        language: 'pt-BR',
        confidence: 0.95
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 78,
        confidenceScore: 90,
        clarityScore: 82,
        keywords: ['Angular', 'TypeScript', 'WebRTC'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: [
        'Aprofundar conhecimentos em RxJS',
        'Falar com mais calma sobre projetos anteriores'
      ],
      strengths: [
        'Excelente comunicação interpessoal',
        'Domínio da stack técnica básica'
      ],
      improvementAreas: [
        'Gerenciamento de estado complexo'
      ],
      overallScore: 84,
      generatedAt: new Date()
    });
  }
}
