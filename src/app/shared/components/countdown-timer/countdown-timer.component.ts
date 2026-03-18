import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-countdown-timer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-xl font-bold font-mono">
      {{ timeRemaining }}
    </div>
  `
})
export class CountdownTimerComponent {
  @Input() seconds: number = 0;

  get timeRemaining() {
    const mins = Math.floor(this.seconds / 60);
    const secs = this.seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
}
