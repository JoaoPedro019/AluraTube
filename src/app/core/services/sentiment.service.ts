import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/sentiment.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(content: string): Observable<SentimentResult> {
    let classification: SentimentResult['classification'] = 'NEUTRAL';
    let score = 0.5;

    if (content.toLowerCase().includes('bom') || content.toLowerCase().includes('ótimo')) {
      classification = 'POSITIVE';
      score = 0.8;
    } else if (content.toLowerCase().includes('ruim') || content.toLowerCase().includes('atraso')) {
      classification = 'NEGATIVE';
      score = 0.2;
    }

    return of({
      classification,
      score,
      keywords: [],
      suggestions: content.length < 10 ? ['Tente detalhar mais o feedback'] : [],
      biasWarnings: []
    });
  }
}
