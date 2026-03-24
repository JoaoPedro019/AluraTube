import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="badge" [ngClass]="classification.toLowerCase()">
      {{ classification }}
    </span>
  `,
  styles: [`
    .badge {
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-weight: 600;
      font-size: 0.75rem;
      text-transform: uppercase;
    }
    .positive { background: #E6F4EA; color: #1E8E3E; }
    .negative { background: #FCE8E6; color: #D93025; }
    .neutral { background: #F1F3F4; color: #5F6368; }
  `]
})
export class SentimentBadgeComponent {
  @Input() classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
}
