import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span class="p-2 border-round text-sm font-bold flex align-items-center gap-2" [ngClass]="getBadgeClass()">
      <i class="pi" [ngClass]="getIcon()"></i>
      {{ sentiment | titlecase }}
    </span>
  `,
  styles: [`
    .sentiment-positive { background-color: #DEF7EC; color: #03543F; }
    .sentiment-negative { background-color: #FDE8E8; color: #9B1C1C; }
    .sentiment-neutral { background-color: #E5E7EB; color: #374151; }
  `]
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';

  getBadgeClass(): string {
    return `sentiment-${this.sentiment.toLowerCase()}`;
  }

  getIcon(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'pi-thumbs-up-fill';
      case 'NEGATIVE': return 'pi-thumbs-down-fill';
      default: return 'pi-minus-circle-fill';
    }
  }
}
