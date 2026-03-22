import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="sentiment-badge" [ngClass]="getBadgeClass()">
      <i [ngClass]="getIconClass()"></i>
      {{ sentiment }}
    </span>
  `,
  styles: [`
    .sentiment-badge {
      display: inline-flex;
      align-items: center;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.75rem;
      text-transform: uppercase;
      gap: 0.25rem;
    }
    .badge-positive { background-color: #C8E6C9; color: #256029; }
    .badge-neutral { background-color: #FEEDAF; color: #8A5340; }
    .badge-negative { background-color: #FFCDD2; color: #C63737; }
  `]
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' = 'NEUTRAL';

  getBadgeClass() {
    return {
      'badge-positive': this.sentiment === 'POSITIVE',
      'badge-neutral': this.sentiment === 'NEUTRAL',
      'badge-negative': this.sentiment === 'NEGATIVE',
    };
  }

  getIconClass() {
    return {
      'pi pi-check-circle': this.sentiment === 'POSITIVE',
      'pi pi-minus-circle': this.sentiment === 'NEUTRAL',
      'pi pi-exclamation-circle': this.sentiment === 'NEGATIVE',
    };
  }
}
