import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Interview } from '../models/interview.model';

@Injectable({
  providedIn: 'root'
})
export class InterviewService {
  private interviews: Interview[] = [
    {
      id: '1',
      candidateId: 'c1',
      candidateName: 'João Silva',
      candidateEmail: 'joao@email.com',
      interviewerId: 'i1',
      interviewerName: 'Maria Gestora',
      scheduledAt: new Date(),
      duration: 60,
      status: 'SCHEDULED',
      roomLink: '/video-call/room/1',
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
}
