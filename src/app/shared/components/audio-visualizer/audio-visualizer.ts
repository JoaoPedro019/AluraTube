import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audio-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="visualizer">
      <div *ngFor="let bar of bars" class="bar" [style.height.%]="bar * 100"></div>
    </div>
  `,
  styles: [`
    .visualizer {
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 20px;
      width: 40px;
    }
    .bar {
      flex: 1;
      background: var(--p-primary-color);
      min-height: 2px;
      transition: height 0.1s ease;
    }
  `]
})
export class AudioVisualizerComponent {
  @Input() stream: MediaStream | null = null;
  bars = [0.1, 0.5, 0.3, 0.8, 0.4]; // Mocked bars
}
