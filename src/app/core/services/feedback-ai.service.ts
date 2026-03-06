import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'ai-1',
      interviewId,
      transcription: {
        fullText: '...',
        segments: [],
        language: 'pt-BR',
        confidence: 0.95
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 75,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['estágio', 'proativo', 'experiência'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Desenvolver melhor os exemplos técnicos.', 'Praticar o storytelling da carreira.'],
      strengths: ['Boa postura corporal', 'Comunicação assertiva', 'Entusiasmo pela vaga'],
      improvementAreas: ['Demonstração de competências técnicas específicas'],
      overallScore: 82,
      generatedAt: new Date()
    });
  }
}
