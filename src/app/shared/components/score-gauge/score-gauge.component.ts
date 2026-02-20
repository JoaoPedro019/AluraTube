import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="gauge-container">
      <div class="gauge-bar">
        <div class="gauge-fill" [style.width.%]="score" [ngClass]="getScoreClass()"></div>
      </div>
      <span class="score-label">{{ label }}: {{ score }}%</span>
    </div>
  `,
  styles: [`
    .gauge-container { margin-bottom: 1rem; }
    .gauge-bar {
      height: 8px;
      background-color: var(--surface-border);
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 0.25rem;
    }
    .gauge-fill { height: 100%; transition: width 0.5s ease-in-out; }
    .score-high { background-color: #4caf50; }
    .score-med { background-color: #ffc107; }
    .score-low { background-color: #f44336; }
    .score-label { font-size: 0.8rem; font-weight: 600; }
  `]
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = 'Score';

  getScoreClass() {
    if (this.score >= 80) return 'score-high';
    if (this.score >= 50) return 'score-med';
    return 'score-low';
  }
}
