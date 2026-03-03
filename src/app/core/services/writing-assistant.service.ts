import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WritingAssistantService {
  getSuggestions(text: string): Observable<string[]> {
    if (text.length > 10) {
      return of([
        'Tente ser mais específico sobre as habilidades técnicas.',
        'Considere adicionar exemplos práticos do desempenho.'
      ]);
    }
    return of([]);
  }
}
