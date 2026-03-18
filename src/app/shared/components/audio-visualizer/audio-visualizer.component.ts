import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audio-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex align-items-end gap-1 h-2rem">
      <div *ngFor="let bar of bars" class="bg-primary w-2px" [style.height.%]="bar"></div>
    </div>
  `
})
export class AudioVisualizerComponent {
  @Input() isActive: boolean = false;
  bars = [20, 40, 60, 80, 40, 60, 20, 10]; // Mock animation
}
