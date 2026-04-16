import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KnobModule } from 'primeng/knob';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule, KnobModule, FormsModule],
  template: `
    <div class="flex flex-column align-items-center">
      <p-knob [(ngModel)]="score" [readonly]="true" [size]="100" [valueColor]="color"></p-knob>
      <span class="mt-2 font-bold">{{ label }}</span>
    </div>
  `
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = '';

  get color(): string {
    if (this.score >= 80) return '#22C55E';
    if (this.score >= 50) return '#F59E0B';
    return '#EF4444';
  }
}
