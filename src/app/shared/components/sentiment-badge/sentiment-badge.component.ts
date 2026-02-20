import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [ngClass]="'badge-' + sentiment.toLowerCase()">
      {{ sentiment }}
    </span>
  `,
  styles: [`
    .badge {
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
    }
    .badge-positive { background-color: #C8E6C9; color: #256029; }
    .badge-negative { background-color: #FFCDD2; color: #C63737; }
    .badge-neutral { background-color: #FEEDAF; color: #8A5340; }
  `]
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
}
