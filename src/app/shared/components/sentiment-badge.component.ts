import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="p-1 px-2 border-round text-white" [ngClass]="getBadgeClass()">
      {{ sentiment | uppercase }}
    </span>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';

  getBadgeClass() {
    return {
      'bg-green-500': this.sentiment === 'POSITIVE',
      'bg-red-500': this.sentiment === 'NEGATIVE',
      'bg-gray-500': this.sentiment === 'NEUTRAL'
    };
  }
}
