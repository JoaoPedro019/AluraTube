import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/all.models';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  preview(content: string): Observable<SentimentResult> {
    const isPositive = content.includes('bom') || content.includes('excelente') || content.includes('ótimo');
    const isNegative = content.includes('ruim') || content.includes('péssimo') || content.includes('atrasado');

    const result: SentimentResult = {
      classification: isPositive ? 'POSITIVE' : (isNegative ? 'NEGATIVE' : 'NEUTRAL'),
      score: isPositive ? 0.8 : (isNegative ? 0.2 : 0.5),
      keywords: [],
      suggestions: isNegative ? ['Tente usar uma linguagem mais construtiva.'] : [],
      biasWarnings: []
    };
    return of(result);
  }

  getHistory(): Observable<SentimentResult[]> {
    return of([]);
  }
}
