import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(text: string): Observable<SentimentResult> {
    return of({
      classification: 'NEUTRAL',
      score: 0.5,
      keywords: [],
      suggestions: ['Tente ser mais específico sobre as habilidades técnicas.'],
      biasWarnings: []
    });
  }
}
