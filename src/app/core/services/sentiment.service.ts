import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzeSentiment(text: string): Observable<SentimentResult> {
    const classification = text.length > 50 ? 'POSITIVE' : 'NEUTRAL';
    return of({
      classification: classification as any,
      score: 0.85,
      keywords: ['test', 'analysis'],
      suggestions: ['Consider adding more details'],
      biasWarnings: []
    });
  }
}
