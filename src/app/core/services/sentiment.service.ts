import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/feedback.model';
import { SentimentHistory } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(content: string): Observable<SentimentResult> {
    const isPositive = content.length > 20 && !content.includes('ruim');
    return of({
      classification: isPositive ? 'POSITIVE' : 'NEUTRAL',
      score: isPositive ? 0.8 : 0.5,
      keywords: isPositive ? ['bom', 'ótimo'] : [],
      suggestions: content.length < 10 ? ['Tente detalhar mais o feedback'] : [],
      biasWarnings: []
    });
  }

  getHistory(targetId: string): Observable<SentimentHistory[]> {
    return of([
        { id: 'h1', targetId, sentiment: 'POSITIVE', score: 0.9, timestamp: new Date() }
    ]);
  }
}
