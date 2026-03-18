import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sentimentLabel',
  standalone: true
})
export class SentimentLabelPipe implements PipeTransform {
  transform(value: string): string {
    const labels: { [key: string]: string } = {
      'POSITIVE': 'Positivo',
      'NEUTRAL': 'Neutro',
      'NEGATIVE': 'Negativo'
    };
    return labels[value] || value;
  }
}
