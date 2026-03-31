import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SentimentResult } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  analyzePreview(content: string): Observable<SentimentResult> {
    if (content.length < 5) {
      return of({
        classification: 'NEUTRAL',
        score: 0.5,
        keywords: [],
        suggestions: [],
        biasWarnings: []
      });
    }

    const lowerContent = content.toLowerCase();
    let classification: SentimentResult['classification'] = 'NEUTRAL';
    let score = 0.5;
    const keywords: string[] = [];

    if (lowerContent.includes('bom') || lowerContent.includes('excelente') || lowerContent.includes('gosto')) {
      classification = 'POSITIVE';
      score = 0.85;
      keywords.push('positivo', 'elogio');
    } else if (lowerContent.includes('ruim') || lowerContent.includes('péssimo') || lowerContent.includes('difícil')) {
      classification = 'NEGATIVE';
      score = 0.15;
      keywords.push('negativo', 'crítica');
    }

    return of({
      classification,
      score,
      keywords,
      suggestions: content.length > 50 ? [] : ['Tente escrever um pouco mais para termos uma análise melhor.'],
      biasWarnings: []
    });
  }

  getWritingAssistantSuggestions(content: string): Observable<string[]> {
    if (content.length < 20) {
      return of(['O texto está muito curto.', 'Adicione mais detalhes sobre o desempenho observado.']);
    }
    return of(['Sugestão: Adicione exemplos concretos de situações que demonstrem os pontos citados.']);
  }
}
