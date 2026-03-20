import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="score-gauge flex flex-column align-items-center">
      <div class="text-4xl font-bold" [ngClass]="getColorClass()">{{ score }}%</div>
      <div class="text-sm text-500">{{ label }}</div>
    </div>
  `
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = 'Score';

  getColorClass() {
    if (this.score >= 80) return 'text-green-500';
    if (this.score >= 50) return 'text-orange-500';
    return 'text-red-500';
  }
}
