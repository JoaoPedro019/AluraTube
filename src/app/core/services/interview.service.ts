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
      candidateName: 'Fulano de Tal',
      candidateEmail: 'fulano@example.com',
      interviewerId: 'i1',
      interviewerName: 'Recrutador Alpha',
      scheduledAt: new Date(),
      duration: 45,
      status: 'SCHEDULED',
      roomLink: '/video-call/1',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  getInterviews(): Observable<Interview[]> {
    return of(this.mockInterviews);
  }

  getInterview(id: string): Observable<Interview | undefined> {
    return of(this.mockInterviews.find(i => i.id === id));
  }

  createInterview(interview: Partial<Interview>): Observable<Interview> {
    const newInterview: Interview = {
      ...interview,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date()
    } as Interview;
    this.mockInterviews.push(newInterview);
    return of(newInterview);
  }

  updateStatus(id: string, status: Interview['status']): Observable<void> {
    const interview = this.mockInterviews.find(i => i.id === id);
    if (interview) {
      interview.status = status;
    }
    return of(undefined);
  }
}
