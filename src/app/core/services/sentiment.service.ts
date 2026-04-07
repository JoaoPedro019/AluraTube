import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  getSentimentPreview(content: string): Observable<SentimentResult> {
    const classification = content.includes('ruim') ? 'NEGATIVE' : content.includes('bom') ? 'POSITIVE' : 'NEUTRAL';
    return of({
      classification,
      score: classification === 'POSITIVE' ? 0.9 : classification === 'NEGATIVE' ? 0.2 : 0.5,
      keywords: ['feedback', 'análise'],
      suggestions: ['Tente ser mais específico nas melhorias.'],
      biasWarnings: []
    });
  }

  getWritingAssistantSuggestions(content: string): Observable<string[]> {
    return of(['Use palavras mais diretas.', 'O parágrafo 1 está excelente.']);
  }
}
