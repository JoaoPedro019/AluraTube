import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(text: string): Observable<SentimentResult> {
    let classification: SentimentResult['classification'] = 'NEUTRAL';
    let score = 0.5;

    if (text.toLowerCase().includes('bom') || text.toLowerCase().includes('excelente')) {
      classification = 'POSITIVE';
      score = 0.8;
    } else if (text.toLowerCase().includes('ruim') || text.toLowerCase().includes('problema')) {
      classification = 'NEGATIVE';
      score = 0.2;
    }

    return of({
      classification,
      score,
      keywords: [],
      suggestions: [],
      biasWarnings: []
    });
  }
}
