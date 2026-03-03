import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAiService {
  getFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'f1',
      interviewId: interviewId,
      transcription: {
        fullText: 'Olá, bom dia! Gostaria de saber sobre sua experiência com Angular.',
        segments: [],
        language: 'pt-BR',
        confidence: 0.98
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 78,
        confidenceScore: 92,
        clarityScore: 80,
        keywords: ['Angular', 'WebRTC', 'RxJS'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Falar mais sobre experiências passadas com backend.'],
      strengths: ['Excelente comunicação verbal', 'Domínio de Angular'],
      improvementAreas: ['Profundidade técnica em banco de dados'],
      overallScore: 83,
      generatedAt: new Date()
    });
  }
}
