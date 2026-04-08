import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Interview } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class InterviewService {
  private mockInterviews: Interview[] = [
    {
      id: '1',
      candidateId: 'c1',
      candidateName: 'João Silva',
      candidateEmail: 'joao@example.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Recrutadora',
      scheduledAt: new Date(Date.now() + 86400000),
      duration: 30,
      status: 'SCHEDULED',
      roomLink: '/video-call/1',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      candidateId: 'c2',
      candidateName: 'Maria Santos',
      candidateEmail: 'maria@example.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Recrutadora',
      scheduledAt: new Date(Date.now() - 86400000),
      duration: 45,
      status: 'COMPLETED',
      roomLink: '/video-call/2',
      recordingConsent: true,
      recordingUrl: 'https://example.com/recording2.mp4',
      transcriptionStatus: 'COMPLETED',
      feedbackStatus: 'COMPLETED',
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 86400000)
    }
  ];

  getInterviews(): Observable<Interview[]> {
    return of(this.mockInterviews);
  }

  getInterviewById(id: string): Observable<Interview | undefined> {
    return of(this.mockInterviews.find(i => i.id === id));
  }
}
