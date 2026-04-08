import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Knob } from 'primeng/knob';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-score-gauge',
  standalone: true,
  imports: [CommonModule, Knob, FormsModule],
  template: `
    <div class="flex flex-column align-items-center">
      <p-knob
        [(ngModel)]="score"
        [readonly]="true"
        [size]="size"
        [valueColor]="color"
        [rangeColor]="'#eee'"
        valueTemplate="{value}%">
      </p-knob>
      <span class="text-sm font-bold mt-2">{{ label }}</span>
    </div>
  `
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = '';
  @Input() size: number = 100;

  get color(): string {
    if (this.score >= 80) return '#4caf50';
    if (this.score >= 50) return '#ff9800';
    return '#f44336';
  }
}
