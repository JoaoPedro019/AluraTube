import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    const feedback: AIFeedback = {
      id: Math.random().toString(36).substr(2, 9),
      interviewId: interviewId,
      transcription: {
        fullText: 'Hello, how are you today? I am doing well, thank you!',
        segments: [],
        language: 'pt-BR',
        confidence: 0.96
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 78,
        confidenceScore: 92,
        clarityScore: 88,
        keywords: ['Angular', 'RxJS', 'TypeScript'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: [
        'Study more about PrimeNG themes.',
        'Improve eye contact with the camera.'
      ],
      strengths: [
        'Very confident speech.',
        'Excellent technical knowledge of Angular.'
      ],
      improvementAreas: [
        'Better clarity in describing past experiences.'
      ],
      overallScore: 86,
      generatedAt: new Date()
    };
    return of(feedback);
  }
}
