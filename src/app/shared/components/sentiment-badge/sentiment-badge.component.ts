import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="px-2 py-1 border-round text-sm font-bold" [ngClass]="getBadgeClass()">
      {{ sentiment }}
    </span>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' = 'NEUTRAL';

  getBadgeClass() {
    return {
      'bg-green-100 text-green-700': this.sentiment === 'POSITIVE',
      'bg-blue-100 text-blue-700': this.sentiment === 'NEUTRAL',
      'bg-red-100 text-red-700': this.sentiment === 'NEGATIVE'
    };
  }
}
