import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback, Transcription, InterviewAnalysis } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  private mockAIFeedback: AIFeedback = {
    id: 'f1',
    interviewId: '2', // Matches Maria Oliveira's interview from InterviewService
    transcription: {
      fullText: 'Sim, eu trabalhei com Angular por um ano e gosto muito da componentização.',
      segments: [],
      language: 'pt-BR',
      confidence: 0.94
    },
    analysis: {
      communicationScore: 85,
      technicalKnowledgeScore: 78,
      confidenceScore: 92,
      clarityScore: 88,
      keywords: ['Angular', 'Typescript', 'Componentes', 'Serviços'],
      sentiment: 'POSITIVE',
      redFlags: []
    },
    recommendations: [
      'Tente detalhar mais seus projetos passados.',
      'Excelente postura e tom de voz.'
    ],
    strengths: [
      'Boa fluência verbal',
      'Conhecimento sólido de conceitos básicos'
    ],
    improvementAreas: [
      'Poderia ser mais específico em detalhes técnicos'
    ],
    overallScore: 84,
    generatedAt: new Date()
  };

  getAIFeedbackByInterviewId(interviewId: string): Observable<AIFeedback> {
    return of({
      ...this.mockAIFeedback,
      interviewId
    });
  }

  generateFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      ...this.mockAIFeedback,
      interviewId,
      generatedAt: new Date()
    });
  }
}
