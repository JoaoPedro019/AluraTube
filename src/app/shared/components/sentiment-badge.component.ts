import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="px-2 py-1 border-round text-xs font-bold" [ngClass]="getBadgeClass()">
      {{ label }}
    </span>
  `,
  styles: []
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' | undefined;
  @Input() label: string = '';

  getBadgeClass() {
    switch (this.sentiment) {
      case 'POSITIVE': return 'bg-green-100 text-green-700';
      case 'NEGATIVE': return 'bg-red-100 text-red-700';
      case 'NEUTRAL': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  }
}
