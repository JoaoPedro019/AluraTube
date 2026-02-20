import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getFeedback(interviewId: string): Observable<AIFeedback> {
    const mockFeedback: AIFeedback = {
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
        keywords: ['Angular', 'RxJS', 'Sinalização'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: [
        'Praticar mais conceitos de WebRTC',
        'Melhorar a explicação sobre ciclos de vida do Angular'
      ],
      strengths: [
        'Excelente comunicação interpessoal',
        'Demonstrou proatividade',
        'Ótima clareza na exposição de ideias'
      ],
      improvementAreas: [
        'Conhecimento técnico em sockets',
        'Gestão de tempo na resposta'
      ],
      overallScore: 82,
      generatedAt: new Date()
    };
    return of(mockFeedback);
  }

  generatePDF(interviewId: string): Observable<string> {
    return of('https://storage.example.com/reports/feedback-1.pdf');
  }
}
