import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAiService {
  getInterviewFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'f1',
      interviewId,
      transcription: {
        fullText: 'Olá, bom dia. Vamos começar a entrevista...',
        segments: [
          { speaker: 'INTERVIEWER', text: 'Olá, bom dia. Vamos começar a entrevista...', startTime: 0, endTime: 5, confidence: 0.98 },
          { speaker: 'CANDIDATE', text: 'Bom dia, estou pronto.', startTime: 6, endTime: 8, confidence: 0.99 }
        ],
        language: 'pt-BR',
        confidence: 0.97
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 70,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['Angular', 'RxJS', 'WebRTC'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre padrões de projeto em Angular'],
      strengths: ['Excelente comunicação', 'Confiança'],
      improvementAreas: ['Conhecimento técnico em profundidade'],
      overallScore: 81,
      generatedAt: new Date()
    });
  }
}
