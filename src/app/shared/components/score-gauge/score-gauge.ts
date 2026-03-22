import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="gauge-container">
      <div class="gauge-bar">
        <div class="gauge-fill" [ngStyle]="{'width': score + '%', 'background-color': getGaugeColor()}"></div>
      </div>
      <div class="gauge-label">
        <span class="label-name">{{ label }}</span>
        <span class="label-value">{{ score }}%</span>
      </div>
    </div>
  `,
  styles: [`
    .gauge-container {
      width: 100%;
      margin-bottom: 1rem;
    }
    .gauge-bar {
      height: 1rem;
      background-color: #e0e0e0;
      border-radius: 8px;
      overflow: hidden;
      margin-bottom: 0.5rem;
    }
    .gauge-fill {
      height: 100%;
      border-radius: 8px;
      transition: width 0.5s ease-in-out;
    }
    .gauge-label {
      display: flex;
      justify-content: space-between;
      font-size: 0.85rem;
      font-weight: 500;
      color: var(--text-color-secondary);
    }
  `]
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = '';

  getGaugeColor(): string {
    if (this.score >= 80) return '#22C55E'; // Success green
    if (this.score >= 60) return '#F59E0B'; // Warning orange
    return '#EF4444'; // Danger red
  }
}
