import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(text: string): Observable<SentimentResult> {
    const isPositive = text.toLowerCase().includes('bom') || text.toLowerCase().includes('ótimo') || text.toLowerCase().includes('parabéns') || text.toLowerCase().includes('excelente');
    const isNegative = text.toLowerCase().includes('ruim') || text.toLowerCase().includes('péssimo') || text.toLowerCase().includes('falta') || text.toLowerCase().includes('atraso');

    let classification: SentimentResult['classification'] = 'NEUTRAL';
    let score = 0.5;

    if (isPositive) {
      classification = 'POSITIVE';
      score = 0.8;
    } else if (isNegative) {
      classification = 'NEGATIVE';
      score = 0.2;
    }

    return of({
      classification,
      score,
      keywords: text.split(' ').slice(0, 3),
      suggestions: isNegative ? ['Tente ser mais construtivo ao apontar pontos de melhoria.'] : [],
      biasWarnings: []
    });
  }
}
