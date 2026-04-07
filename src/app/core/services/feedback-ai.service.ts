import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AIFeedback, InterviewAnalysis, Transcription } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackAIService {
  private mockAnalysis: InterviewAnalysis = {
    communicationScore: 85,
    technicalKnowledgeScore: 90,
    confidenceScore: 80,
    clarityScore: 88,
    keywords: ['Angular', 'WebRTC', 'TypeScript', 'Sass', 'IA'],
    sentiment: 'POSITIVE',
    redFlags: []
  };

  private mockAIFeedback: AIFeedback = {
    id: 'f1',
    interviewId: '2',
    transcription: {} as Transcription, // would be linked
    analysis: this.mockAnalysis,
    recommendations: [
      'Continue aprofundando seus conhecimentos em testes unitários.',
      'Excelente clareza ao explicar conceitos complexos.'
    ],
    strengths: [
      'Boa fluência técnica',
      'Atitude proativa durante a entrevista'
    ],
    improvementAreas: [
      'Poderia falar mais sobre experiências com metodologias ágeis.'
    ],
    overallScore: 86,
    generatedAt: new Date()
  };

  getAIFeedbackByInterviewId(interviewId: string): Observable<AIFeedback> {
    return of(this.mockAIFeedback);
  }
}
