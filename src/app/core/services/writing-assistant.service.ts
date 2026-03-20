import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WritingAssistantService {
  getSuggestions(text: string): Observable<string[]> {
    if (!text) return of([]);
    return of([
      'Considere usar palavras mais positivas.',
      'Sua frase está um pouco longa, tente dividi-la.',
      'Excelente clareza no primeiro parágrafo.'
    ]);
  }
}
