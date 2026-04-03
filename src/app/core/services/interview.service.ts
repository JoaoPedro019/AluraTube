import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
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
      interviewerName: 'Carlos Recrutador',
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
      candidateName: 'Maria Souza',
      candidateEmail: 'maria@example.com',
      interviewerId: 'i1',
      interviewerName: 'Carlos Recrutador',
      scheduledAt: new Date(Date.now() - 3600000),
      duration: 45,
      status: 'COMPLETED',
      roomLink: '/video-call/2',
      recordingConsent: true,
      recordingUrl: 'https://example.com/video.mp4',
      transcriptionStatus: 'COMPLETED',
      feedbackStatus: 'COMPLETED',
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  getInterviews(): Observable<Interview[]> {
    return of(this.mockInterviews);
  }

  getInterviewById(id: string): Observable<Interview | undefined> {
    return of(this.mockInterviews.find(i => i.id === id));
  }

  createInterview(interview: Partial<Interview>): Observable<Interview> {
    const newInterview: Interview = {
      ...interview,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SCHEDULED'
    } as Interview;
    this.mockInterviews.push(newInterview);
    return of(newInterview);
  }
}
