import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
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
      roomLink: '/video-call/room/1',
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
    const newInterview = { ...interview, id: Math.random().toString(), createdAt: new Date(), updatedAt: new Date() } as Interview;
    this.mockInterviews.push(newInterview);
    return of(newInterview);
  }
}
