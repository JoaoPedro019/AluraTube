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
      interviewerName: 'Maria Recrutadora',
      scheduledAt: new Date(),
      duration: 45,
      status: 'SCHEDULED',
      roomLink: 'room-123',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      candidateId: 'c2',
      candidateName: 'Ana Souza',
      candidateEmail: 'ana@example.com',
      interviewerId: 'i1',
      interviewerName: 'Maria Recrutadora',
      scheduledAt: new Date(Date.now() + 86400000),
      duration: 30,
      status: 'SCHEDULED',
      roomLink: 'room-456',
      recordingConsent: true,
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
    const newInterview = { ...interview, id: Math.random().toString(36).substr(2, 9) } as Interview;
    this.mockInterviews.push(newInterview);
    return of(newInterview);
  }

  updateInterviewStatus(id: string, status: Interview['status']): Observable<void> {
    const interview = this.mockInterviews.find(i => i.id === id);
    if (interview) {
      interview.status = status;
    }
    return of(undefined);
  }
}
