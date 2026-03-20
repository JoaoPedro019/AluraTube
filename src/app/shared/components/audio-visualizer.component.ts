import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-audio-visualizer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex align-items-center gap-1">
      <div *ngFor="let bar of [1,2,3,4,5]" class="bg-primary border-round" style="width: 4px; height: 12px; transition: height 0.1s ease-in-out;" [style.height.px]="active ? 8 + (bar * 2) : 4"></div>
    </div>
  `
})
export class AudioVisualizerComponent {
  @Input() active: boolean = false;
}
