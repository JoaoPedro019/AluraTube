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
      duration: 30,
      status: 'SCHEDULED',
      roomLink: 'room-123',
      recordingConsent: true,
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  getInterviews(): Observable<Interview[]> {
    return of(this.interviews);
  }

  getInterview(id: string): Observable<Interview | undefined> {
    return of(this.interviews.find(i => i.id === id));
  }

  createInterview(interview: Partial<Interview>): Observable<Interview> {
    const newInterview = { ...interview, id: Math.random().toString(36).substr(2, 9) } as Interview;
    this.interviews.push(newInterview);
    return of(newInterview);
  }

  updateInterview(id: string, interview: Partial<Interview>): Observable<Interview> {
    const index = this.interviews.findIndex(i => i.id === id);
    this.interviews[index] = { ...this.interviews[index], ...interview };
    return of(this.interviews[index]);
  }

  deleteInterview(id: string): Observable<void> {
    this.interviews = this.interviews.filter(i => i.id !== id);
    return of(void 0);
  }

  updateStatus(id: string, status: Interview['status']): Observable<Interview> {
    return this.updateInterview(id, { status });
  }
}
