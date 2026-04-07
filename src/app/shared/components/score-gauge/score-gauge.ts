import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="score-gauge flex flex-column align-items-center">
      <div class="score-value font-bold text-3xl" [ngStyle]="{'color': color}">{{ score }}%</div>
      <div class="score-label text-600">{{ label }}</div>
      <div class="score-bar w-full bg-200 mt-2 border-round overflow-hidden" style="height: 8px;">
        <div class="score-progress h-full" [ngStyle]="{'width.%': score, 'background-color': color}"></div>
      </div>
    </div>
  `
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = 'Score Geral';

  get color(): string {
    if (this.score >= 80) return 'var(--green-500)';
    if (this.score >= 50) return 'var(--orange-500)';
    return 'var(--red-500)';
  }
}
