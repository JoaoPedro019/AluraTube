import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag
      [severity]="getSeverity(sentiment)"
      [value]="getLabel(sentiment)"
      [icon]="getIcon(sentiment)">
    </p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' = 'NEUTRAL';

  getSeverity(sentiment: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    switch (sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEUTRAL': return 'info';
      case 'NEGATIVE': return 'danger';
      default: return 'secondary';
    }
  }

  getLabel(sentiment: string): string {
    switch (sentiment) {
      case 'POSITIVE': return 'Positivo';
      case 'NEUTRAL': return 'Neutro';
      case 'NEGATIVE': return 'Negativo';
      default: return 'Indefinido';
    }
  }

  getIcon(sentiment: string): string {
    switch (sentiment) {
      case 'POSITIVE': return 'pi pi-check-circle';
      case 'NEUTRAL': return 'pi pi-info-circle';
      case 'NEGATIVE': return 'pi pi-exclamation-triangle';
      default: return 'pi pi-question';
    }
  }
}
