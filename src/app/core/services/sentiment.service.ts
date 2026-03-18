import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(text: string): Observable<SentimentResult> {
    return of({
      classification: 'POSITIVE',
      score: 0.85,
      keywords: ['positivo', 'bom'],
      suggestions: ['Tente ser mais específico sobre o feedback técnico.'],
      biasWarnings: []
    });
  }
}
