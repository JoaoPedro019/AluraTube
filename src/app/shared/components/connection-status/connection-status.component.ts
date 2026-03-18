import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-connection-status',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex align-items-center gap-2 text-sm" [ngClass]="getColorClass()">
      <i class="pi pi-circle-fill text-xs"></i>
      {{ quality }}
    </div>
  `
})
export class ConnectionStatusComponent {
  @Input() quality: 'EXCELLENT' | 'GOOD' | 'POOR' | 'DISCONNECTED' = 'GOOD';

  getColorClass() {
    return {
      'text-green-500': this.quality === 'EXCELLENT',
      'text-blue-500': this.quality === 'GOOD',
      'text-orange-500': this.quality === 'POOR',
      'text-red-500': this.quality === 'DISCONNECTED'
    };
  }
}
