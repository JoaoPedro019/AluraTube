import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzeText(text: string): Observable<SentimentResult> {
    // Simple mock logic
    const isPositive = text.length > 20 && !text.includes('ruim');
    const result: SentimentResult = {
      classification: isPositive ? 'POSITIVE' : 'NEUTRAL',
      score: isPositive ? 0.8 : 0.5,
      keywords: text.split(' ').slice(0, 3),
      suggestions: ['Tente ser mais específico sobre as habilidades técnicas.'],
      biasWarnings: []
    };
    return of(result);
  }

  getWritingSuggestions(text: string): Observable<string[]> {
    return of([
      'Considere usar palavras mais positivas.',
      'Destaque pontos de melhoria construtivos.'
    ]);
  }
}
