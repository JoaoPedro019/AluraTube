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
      candidateEmail: 'joao.silva@email.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Souza',
      scheduledAt: new Date(Date.now() + 86400000), // Tomorrow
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
      candidateName: 'Maria Oliveira',
      candidateEmail: 'maria.o@email.com',
      interviewerId: 'i1',
      interviewerName: 'Ana Souza',
      scheduledAt: new Date(Date.now() - 3600000), // 1 hour ago
      duration: 60,
      status: 'COMPLETED',
      roomLink: 'room-456',
      recordingConsent: true,
      recordingUrl: 'https://example.com/recording.mp4',
      transcriptionStatus: 'COMPLETED',
      feedbackStatus: 'COMPLETED',
      createdAt: new Date(Date.now() - 172800000),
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
      id: Math.random().toString(36).substring(7),
      createdAt: new Date(),
      updatedAt: new Date(),
      ...interview
    } as Interview;
    this.mockInterviews.push(newInterview);
    return of(newInterview);
  }

  updateInterviewStatus(id: string, status: Interview['status']): Observable<void> {
    const interview = this.mockInterviews.find(i => i.id === id);
    if (interview) {
      interview.status = status;
      interview.updatedAt = new Date();
    }
    return of(void 0);
  }
}
