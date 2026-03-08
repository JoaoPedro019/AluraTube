import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  previewSentiment(content: string): Observable<SentimentResult> {
    const isPositive = content.toLowerCase().includes('good') || content.toLowerCase().includes('excellent');
    const isNegative = content.toLowerCase().includes('bad') || content.toLowerCase().includes('poor');

    let result: SentimentResult = {
      classification: isPositive ? 'POSITIVE' : (isNegative ? 'NEGATIVE' : 'NEUTRAL'),
      score: isPositive ? 0.9 : (isNegative ? 0.1 : 0.5),
      keywords: [],
      suggestions: [],
      biasWarnings: []
    };
    return of(result);
  }

  getWritingSuggestions(content: string): Observable<string[]> {
    return of(['Consider using more formal language.', 'Check for grammatical errors.']);
  }
}
