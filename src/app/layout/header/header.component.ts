import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-4rem surface-card shadow-1 flex align-items-center justify-content-between px-4 fixed top-0 left-0 right-0 z-3">
      <div class="flex align-items-center gap-2">
        <i class="pi pi-briefcase text-primary text-2xl"></i>
        <span class="text-xl font-bold">CIEE AI Platform</span>
      </div>
      <div class="flex align-items-center gap-3">
        <span class="hidden md:block font-medium">Recrutador Demo</span>
        <i class="pi pi-user-circle text-2xl cursor-pointer"></i>
      </div>
    </header>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class HeaderComponent {}
