import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sentimentLabel',
  standalone: true
})
export class SentimentLabelPipe implements PipeTransform {
  transform(value: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE'): string {
    const labels: Record<string, string> = {
      'POSITIVE': 'Positivo',
      'NEUTRAL': 'Neutro',
      'NEGATIVE': 'Negativo'
    };
    return labels[value] || value;
  }
}
