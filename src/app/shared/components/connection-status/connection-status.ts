import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-connection-status',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [severity]="getSeverity()" [value]="status"></p-tag>
  `
})
export class ConnectionStatusComponent {
  @Input() status: 'EXCELLENT' | 'GOOD' | 'POOR' | 'DISCONNECTED' = 'GOOD';

  getSeverity(): 'success' | 'warn' | 'danger' | 'secondary' {
    switch (this.status) {
      case 'EXCELLENT': return 'success';
      case 'GOOD': return 'success';
      case 'POOR': return 'warn';
      case 'DISCONNECTED': return 'danger';
      default: return 'secondary';
    }
  }
}
