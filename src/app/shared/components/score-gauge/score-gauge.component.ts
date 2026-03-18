import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-column align-items-center">
      <div class="text-4xl font-bold mb-1" [ngStyle]="{'color': getColor()}">
        {{ score }}
      </div>
      <div class="text-500 uppercase text-xs">{{ label }}</div>
    </div>
  `
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = 'Score';

  getColor() {
    if (this.score >= 80) return '#4caf50';
    if (this.score >= 50) return '#ff9800';
    return '#f44336';
  }
}
