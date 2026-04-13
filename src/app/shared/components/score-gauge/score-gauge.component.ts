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
      <p-knob
        [(ngModel)]="score"
        [readonly]="true"
        [size]="size"
        [valueColor]="getColor()"
        rangeColor="#dfe7ef">
      </p-knob>
      <span class="text-600 font-medium mt-2">{{ label }}</span>
    </div>
  `
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = '';
  @Input() size: number = 100;

  getColor(): string {
    if (this.score >= 80) return '#22C55E';
    if (this.score >= 50) return '#EAB308';
    return '#EF4444';
  }
}
