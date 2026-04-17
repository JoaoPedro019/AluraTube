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
      candidateEmail: 'joao.silva@example.com',
      interviewerId: 'i1',
      interviewerName: 'Maria Gestora',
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
      candidateName: 'Ana Souza',
      candidateEmail: 'ana.souza@example.com',
      interviewerId: 'i1',
      interviewerName: 'Maria Gestora',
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
    return of(this.mockInterviews.find(i => i.id === id));
  }

  updateStatus(id: string, status: Interview['status']): Observable<void> {
    const interview = this.mockInterviews.find(i => i.id === id);
    if (interview) {
      interview.status = status;
    }
    return of(void 0);
  }
}
