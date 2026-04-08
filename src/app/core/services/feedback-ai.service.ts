import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAiService {
  private mockFeedback: AIFeedback = {
    id: 'fb1',
    interviewId: '2',
    transcription: {
      fullText: 'Olá, bom dia. Gostaria de falar sobre minha experiência com Angular...',
      segments: [
        { speaker: 'INTERVIEWER', text: 'Olá, Maria. Conte-me sobre você.', startTime: 0, endTime: 5, confidence: 0.98 },
        { speaker: 'CANDIDATE', text: 'Olá, bom dia. Gostaria de falar sobre minha experiência com Angular...', startTime: 6, endTime: 15, confidence: 0.95 }
      ],
      language: 'pt-BR',
      confidence: 0.96
    },
    analysis: {
      communicationScore: 85,
      technicalKnowledgeScore: 90,
      confidenceScore: 80,
      clarityScore: 88,
      keywords: ['Angular', 'RxJS', 'TypeScript', 'WebRTC'],
      sentiment: 'POSITIVE',
      redFlags: []
    },
    recommendations: [
      'Aprofundar conhecimentos em testes unitários com Vitest.',
      'Melhorar a explicação sobre ciclos de vida complexos.'
    ],
    strengths: [
      'Excelente domínio de PrimeNG.',
      'Comunicação clara e objetiva.',
      'Proatividade demonstrada em projetos anteriores.'
    ],
    improvementAreas: [
      'Arquitetura de microsserviços no frontend.',
      'Otimização de performance em listas longas.'
    ],
    overallScore: 87,
    generatedAt: new Date()
  };

  getFeedbackByInterviewId(interviewId: string): Observable<AIFeedback | undefined> {
    if (interviewId === '2') {
      return of(this.mockFeedback);
    }
    return of(undefined);
  }
}
