import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-connection-status',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex align-items-center">
      <i class="pi pi-circle-fill mr-1" [ngClass]="getStatusClass()"></i>
      <span class="text-xs">{{ quality }}</span>
    </div>
  `
})
export class ConnectionStatusComponent {
  @Input() quality: 'EXCELLENT' | 'GOOD' | 'POOR' | 'DISCONNECTED' = 'GOOD';

  getStatusClass() {
    return {
      'text-green-500': this.quality === 'EXCELLENT',
      'text-yellow-500': this.quality === 'GOOD',
      'text-orange-500': this.quality === 'POOR',
      'text-red-500': this.quality === 'DISCONNECTED'
    };
  }
}
