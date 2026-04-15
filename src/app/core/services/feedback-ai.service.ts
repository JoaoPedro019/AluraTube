import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAiService {
  getAiFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'f1',
      interviewId,
      transcription: {
        fullText: 'Olá, bom dia. Gostaria de falar sobre minha experiência...',
        language: 'pt-BR',
        confidence: 0.98,
        segments: [
          { speaker: 'INTERVIEWER', text: 'Olá, pode começar se apresentando.', startTime: 0, endTime: 5, confidence: 0.99 },
          { speaker: 'CANDIDATE', text: 'Claro. Eu trabalho com desenvolvimento há 3 anos.', startTime: 6, endTime: 12, confidence: 0.97 }
        ]
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 78,
        confidenceScore: 90,
        clarityScore: 82,
        keywords: ['Angular', 'Spring Boot', 'Agile'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre arquitetura de microserviços.'],
      strengths: ['Boa comunicação', 'Confiança'],
      improvementAreas: ['Profundidade técnica em Java'],
      overallScore: 84,
      generatedAt: new Date()
    });
  }
}
