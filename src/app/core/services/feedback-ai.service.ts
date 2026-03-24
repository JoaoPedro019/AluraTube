import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  private mockFeedback: AIFeedback = {
    id: 'f1',
    interviewId: '1',
    transcription: {
      fullText: 'Olá, boa tarde. Como você está? Estou bem, obrigado por perguntar. Vamos começar a entrevista? Sim, estou pronto.',
      language: 'pt-BR',
      confidence: 0.95,
      segments: [
        { speaker: 'INTERVIEWER', text: 'Olá, boa tarde. Como você está?', startTime: 0, endTime: 3, confidence: 0.98 },
        { speaker: 'CANDIDATE', text: 'Estou bem, obrigado por perguntar.', startTime: 3.5, endTime: 6, confidence: 0.97 },
        { speaker: 'INTERVIEWER', text: 'Vamos começar a entrevista?', startTime: 6.5, endTime: 8, confidence: 0.99 },
        { speaker: 'CANDIDATE', text: 'Sim, estou pronto.', startTime: 8.5, endTime: 10, confidence: 0.99 }
      ]
    },
    analysis: {
      communicationScore: 85,
      technicalKnowledgeScore: 78,
      confidenceScore: 92,
      clarityScore: 88,
      keywords: ['Java', 'Spring Boot', 'Angular', 'Comunicação Clara'],
      sentiment: 'POSITIVE',
      redFlags: []
    },
    recommendations: [
      'Aprofundar conhecimentos em microserviços',
      'Manter o nível de confiança durante a explicação técnica'
    ],
    strengths: [
      'Excelente comunicação verbal',
      'Demonstrou clareza nos conceitos básicos de Angular'
    ],
    improvementAreas: [
      'Conhecimento em arquitetura de sistemas'
    ],
    overallScore: 86,
    generatedAt: new Date()
  };

  getFeedbackByInterviewId(interviewId: string): Observable<AIFeedback> {
    return of(this.mockFeedback);
  }
}
