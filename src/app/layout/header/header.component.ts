import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header flex align-items-center justify-content-between px-4 shadow-1 surface-card" style="height: 60px;">
      <div class="flex align-items-center">
        <i class="pi pi-comments mr-2 text-primary text-2xl"></i>
        <h2 class="m-0 text-xl font-bold">CIEE Feedback Platform</h2>
      </div>
      <div class="flex align-items-center">
        <span class="mr-3 font-medium">Recrutador CIEE</span>
        <i class="pi pi-user text-xl border-circle p-2 surface-100"></i>
      </div>
    </header>
  `,
  styles: [`
    .header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
    }
  `]
})
export class HeaderComponent {}
