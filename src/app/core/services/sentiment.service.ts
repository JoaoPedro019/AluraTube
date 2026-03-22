import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  getSentimentAnalysis(text: string): Observable<SentimentResult> {
    const score = text.length > 30 ? 0.75 : 0.4;
    return of({
        classification: score > 0.6 ? 'POSITIVE' : 'NEUTRAL',
        score,
        keywords: text.split(' ').slice(0, 3).filter(k => k.length > 3),
        suggestions: ['Pense em incluir exemplos práticos de trabalho em equipe.'],
        biasWarnings: []
    });
  }

  getSentimentHistory(): Observable<any[]> {
    return of([
        { date: new Date(), score: 0.8, classification: 'POSITIVE' },
        { date: new Date(Date.now() - 86400000), score: 0.6, classification: 'NEUTRAL' }
    ]);
  }
}
