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
      candidateEmail: 'joao@email.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Recrutadora',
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
      candidateName: 'Maria Santos',
      candidateEmail: 'maria@email.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Recrutadora',
      scheduledAt: new Date(Date.now() + 86400000),
      duration: 30,
      status: 'SCHEDULED',
      roomLink: '/video-call/2',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  getInterviews(): Observable<Interview[]> {
    return of(this.mockInterviews);
  }

  getInterviewById(id: string): Observable<Interview | undefined> {
    const interview = this.mockInterviews.find(i => i.id === id);
    return of(interview);
  }

  createInterview(interview: Partial<Interview>): Observable<Interview> {
    const newInterview: Interview = {
      id: Math.random().toString(36).substr(2, 9),
      candidateId: interview.candidateId || '',
      candidateName: interview.candidateName || '',
      candidateEmail: interview.candidateEmail || '',
      interviewerId: interview.interviewerId || '',
      interviewerName: interview.interviewerName || '',
      scheduledAt: interview.scheduledAt || new Date(),
      duration: interview.duration || 30,
      status: 'SCHEDULED',
      roomLink: `/video-call/${Math.random().toString(36).substr(2, 9)}`,
      recordingConsent: interview.recordingConsent || false,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.mockInterviews.push(newInterview);
    return of(newInterview);
  }

  updateStatus(id: string, status: Interview['status']): Observable<boolean> {
    const interview = this.mockInterviews.find(i => i.id === id);
    if (interview) {
      interview.status = status;
      return of(true);
    }
    return of(false);
  }
}
