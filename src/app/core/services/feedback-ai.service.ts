import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAiService {
  getFeedbackForInterview(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'af1',
      interviewId: interviewId,
      transcription: {
        fullText: 'Olá, sou o candidato. Olá, sou o entrevistador.',
        language: 'pt-BR',
        confidence: 0.98,
        segments: [
          { speaker: 'INTERVIEWER', text: 'Olá, pode se apresentar?', startTime: 0, endTime: 2, confidence: 0.99 },
          { speaker: 'CANDIDATE', text: 'Olá, meu nome é João e sou desenvolvedor Angular.', startTime: 3, endTime: 8, confidence: 0.97 }
        ]
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 78,
        confidenceScore: 90,
        clarityScore: 82,
        keywords: ['Angular', 'Frontend', 'Proativo'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre RxJS', 'Melhorar a explicação sobre arquitetura'],
      strengths: ['Ótima comunicação', 'Conhecimento sólido em CSS'],
      improvementAreas: ['Performance em Angular'],
      overallScore: 84,
      generatedAt: new Date()
    });
  }
}
