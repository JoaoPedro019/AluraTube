import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header bg-primary text-white h-4rem px-4 flex align-items-center justify-content-between fixed top-0 left-0 w-full z-5">
      <div class="flex align-items-center gap-2">
        <i class="pi pi-briefcase text-2xl"></i>
        <span class="text-xl font-bold">CIEE AI Feedback</span>
      </div>
      <div class="flex align-items-center gap-3">
        <span class="hidden md:block">Olá, Recrutador</span>
        <div class="w-2rem h-2rem border-circle bg-primary-reverse flex align-items-center justify-content-center">
          <i class="pi pi-user text-primary"></i>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
  `]
})
export class HeaderComponent {}
