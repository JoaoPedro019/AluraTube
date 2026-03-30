import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Interview } from '../models/interview.model';
import { AIFeedback } from '../models/ai-feedback.model';

@Injectable({
  providedIn: 'root'
})
export class InterviewService {
  private interviews: Interview[] = [
    {
      id: '1',
      candidateId: 'cand1',
      candidateName: 'João Silva',
      candidateEmail: 'joao@example.com',
      interviewerId: 'int1',
      interviewerName: 'Maria Gestora',
      scheduledAt: new Date(),
      duration: 60,
      status: 'SCHEDULED',
      roomLink: '/video-call/room-1',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      candidateId: 'cand2',
      candidateName: 'Ana Souza',
      candidateEmail: 'ana@example.com',
      interviewerId: 'int1',
      interviewerName: 'Maria Gestora',
      scheduledAt: new Date(Date.now() + 86400000),
      duration: 45,
      status: 'SCHEDULED',
      roomLink: '/video-call/room-2',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  getInterviews(): Observable<Interview[]> {
    return of(this.interviews);
  }

  getInterviewById(id: string): Observable<Interview | undefined> {
    return of(this.interviews.find(i => i.id === id));
  }

  getAIFeedback(interviewId: string): Observable<AIFeedback> {
    return of({
      id: 'fb1',
      interviewId,
      transcription: {
        fullText: 'Olá, bom dia. Gostaria de falar sobre minha experiência...',
        segments: [],
        language: 'pt-BR',
        confidence: 0.95
      },
      analysis: {
        communicationScore: 85,
        technicalKnowledgeScore: 70,
        confidenceScore: 90,
        clarityScore: 80,
        keywords: ['Angular', 'TypeScript', 'Node.js'],
        sentiment: 'POSITIVE',
        redFlags: []
      },
      recommendations: ['Estudar mais sobre microserviços'],
      strengths: ['Boa comunicação', 'Domínio de frontend'],
      improvementAreas: ['Conhecimento em nuvem'],
      overallScore: 82,
      generatedAt: new Date()
    });
  }
}
