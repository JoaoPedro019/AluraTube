import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sentimentLabel',
  standalone: true
})
export class SentimentLabelPipe implements PipeTransform {
  transform(sentiment: string): string {
    switch (sentiment) {
      case 'POSITIVE': return 'Positivo';
      case 'NEGATIVE': return 'Negativo';
      case 'NEUTRAL': return 'Neutro';
      default: return sentiment;
    }
  }
}
