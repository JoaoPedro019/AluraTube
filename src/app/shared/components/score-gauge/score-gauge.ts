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
      <p-knob [(ngModel)]="score" [readonly]="true" [size]="100" [valueTemplate]="'{value}%'"></p-knob>
      <span class="font-bold mt-2">{{ label }}</span>
    </div>
  `
})
export class ScoreGaugeComponent {
  @Input() score: number = 0;
  @Input() label: string = '';
}
