import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [severity]="getSeverity()" [value]="getValue()"></p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';

  getSeverity(): "success" | "danger" | "warn" | "info" | "secondary" | "contrast" | undefined {
    switch (this.sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'warn';
      default: return 'info';
    }
  }

  getValue(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'Positivo';
      case 'NEGATIVE': return 'Negativo';
      case 'NEUTRAL': return 'Neutro';
      default: return this.sentiment;
    }
  }
}
