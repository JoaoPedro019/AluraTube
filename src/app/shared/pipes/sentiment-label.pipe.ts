import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sentimentLabel',
  standalone: true
})
export class SentimentLabelPipe implements PipeTransform {
  transform(value: string): string {
    const labels: Record<string, string> = {
      'POSITIVE': 'Positivo',
      'NEGATIVE': 'Negativo',
      'NEUTRAL': 'Neutro'
    };
    return labels[value] || value;
  }
}
