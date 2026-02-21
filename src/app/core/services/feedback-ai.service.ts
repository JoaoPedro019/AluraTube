import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAiService {
  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'ai-1',
      interviewId,
      transcription: { fullText: '', segments: [], language: 'pt-BR', confidence: 1 },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 70,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['Angular', 'TypeScript', 'WebRTC'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre bancos de dados NoSQL'],
      strengths: ['Boa comunicação', 'Conhecimento sólido de Angular'],
      improvementAreas: ['Bancos de dados'],
      overallScore: 82,
      generatedAt: new Date()
    });
  }
}
