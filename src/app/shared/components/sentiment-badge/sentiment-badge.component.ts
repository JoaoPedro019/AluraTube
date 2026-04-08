import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tag } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, Tag],
  template: `
    <p-tag [value]="label" [severity]="severity"></p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' | undefined;

  get label(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'Positivo';
      case 'NEGATIVE': return 'Negativo';
      case 'NEUTRAL': return 'Neutro';
      default: return 'Pendente';
    }
  }

  get severity(): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (this.sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'info';
      default: return 'secondary';
    }
  }
}
