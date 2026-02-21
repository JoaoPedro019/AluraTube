import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-countdown-timer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="timer" [class.warning]="secondsLeft < 60">
      {{ formatTime(secondsLeft) }}
    </div>
  `,
  styles: [`
    .timer { font-weight: bold; font-size: 1.2rem; }
    .warning { color: var(--p-red-500); }
  `]
})
export class CountdownTimerComponent implements OnInit, OnDestroy {
  @Input() durationMinutes: number = 0;
  secondsLeft: number = 0;
  private interval: any;

  ngOnInit() {
    this.secondsLeft = this.durationMinutes * 60;
    this.interval = setInterval(() => {
      if (this.secondsLeft > 0) this.secondsLeft--;
    }, 1000);
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  formatTime(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
