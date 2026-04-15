import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="h-4rem px-4 flex align-items-center justify-content-between surface-card border-bottom-1 surface-border fixed top-0 left-0 w-full z-5">
      <div class="flex align-items-center gap-2">
        <i class="pi pi-bolt text-primary text-3xl"></i>
        <span class="text-2xl font-bold">CIEE AI Feedback</span>
      </div>
      <div class="flex align-items-center gap-3">
        <span class="font-medium">Maria Gestora</span>
        <div class="w-2rem h-2rem border-circle surface-300 flex align-items-center justify-content-center">
          <i class="pi pi-user"></i>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {}
