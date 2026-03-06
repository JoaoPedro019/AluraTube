import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="score-gauge flex flex-column align-items-center justify-content-center p-3 border-circle border-3 border-primary bg-white shadow-2" style="width: 100px; height: 100px;">
      <span class="text-2xl font-bold text-primary">{{ score }}%</span>
      <span class="text-xs text-500 font-medium">{{ label }}</span>
    </div>
  `,
  styles: [`
    :host { display: inline-block; }
  `]
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = 'Score';
}
