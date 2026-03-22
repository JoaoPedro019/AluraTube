import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { AIFeedback } from '../models/interview.model';
import { TranscriptionService } from './transcription.service';

@Injectable({
  providedIn: 'root'
})
export class AIFeedbackService {
  constructor(private transcriptionService: TranscriptionService) {}

  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    const mockAIFeedback: AIFeedback = {
        id: 'ai-fb-1',
        interviewId,
        transcription: {
            fullText: 'Texto completo...',
            segments: [],
            language: 'pt-BR',
            confidence: 0.95
        },
        analysis: {
            communicationScore: 85,
            technicalKnowledgeScore: 78,
            confidenceScore: 82,
            clarityScore: 90,
            keywords: ['CIEE', 'Estágio', 'Educação'],
            sentiment: 'POSITIVE',
            redFlags: []
        },
        recommendations: [
            'Tente dar exemplos mais específicos de suas experiências acadêmicas.',
            'Mantenha o bom contato visual durante as respostas.'
        ],
        strengths: [
            'Excelente articulação de ideias.',
            'Entusiasmo visível pela missão do CIEE.'
        ],
        improvementAreas: [
            'Fale um pouco mais devagar ao explicar conceitos técnicos complexos.'
        ],
        overallScore: 84,
        generatedAt: new Date()
    };
    return of(mockAIFeedback);
  }

  generatePdf(interviewId: string): Observable<Blob> {
    return of(new Blob(['PDF Content Mock'], { type: 'application/pdf' }));
  }
}
