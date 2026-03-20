import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-countdown-timer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-2xl font-mono text-primary">{{ displayTime }}</div>
  `
})
export class CountdownTimerComponent implements OnInit, OnDestroy {
  @Input() seconds: number = 60;
  displayTime: string = '00:00';
  private timer: any;

  ngOnInit() {
    this.startTimer();
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  private startTimer() {
    this.updateDisplay();
    this.timer = setInterval(() => {
      if (this.seconds > 0) {
        this.seconds--;
        this.updateDisplay();
      } else {
        clearInterval(this.timer);
      }
    }, 1000);
  }

  private updateDisplay() {
    const mins = Math.floor(this.seconds / 60);
    const secs = this.seconds % 60;
    this.displayTime = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
}
