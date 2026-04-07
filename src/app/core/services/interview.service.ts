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
      candidateName: 'Carlos Silva',
      candidateEmail: 'carlos@exemplo.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Souza',
      scheduledAt: new Date(),
      duration: 45,
      status: 'SCHEDULED',
      roomLink: '/video-call/1',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      candidateId: 'c2',
      candidateName: 'Beatriz Costa',
      candidateEmail: 'beatriz@exemplo.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Souza',
      scheduledAt: new Date(Date.now() + 86400000),
      duration: 30,
      status: 'COMPLETED',
      roomLink: '/video-call/2',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date(),
      transcriptionStatus: 'COMPLETED',
      feedbackStatus: 'COMPLETED'
    }
  ];

  getInterviews(): Observable<Interview[]> {
    return of(this.mockInterviews);
  }

  getInterviewById(id: string): Observable<Interview | undefined> {
    return of(this.mockInterviews.find(i => i.id === id));
  }

  scheduleInterview(interview: Partial<Interview>): Observable<Interview> {
    const newInterview: Interview = {
      id: Math.random().toString(36).substr(2, 9),
      ...interview,
      status: 'SCHEDULED',
      createdAt: new Date(),
      updatedAt: new Date()
    } as Interview;
    this.mockInterviews.push(newInterview);
    return of(newInterview);
  }
}
