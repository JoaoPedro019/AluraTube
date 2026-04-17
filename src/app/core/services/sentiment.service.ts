import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(text: string): Observable<SentimentResult> {
    const isPositive = text.length > 20 && !text.includes('ruim') && !text.includes('difícil');
    return of({
      classification: isPositive ? 'POSITIVE' : 'NEUTRAL',
      score: isPositive ? 0.8 : 0.5,
      keywords: text.split(' ').slice(0, 3),
      suggestions: text.length < 10 ? ['Tente detalhar mais seu feedback.'] : [],
      biasWarnings: []
    });
  }
}
