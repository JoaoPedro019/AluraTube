import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-4rem bg-primary text-white flex align-items-center px-4 shadow-2 fixed top-0 left-0 right-0 z-5">
      <div class="text-2xl font-bold flex align-items-center">
        <i class="pi pi-briefcase mr-2 text-3xl"></i>
        <span>CIEE - Feedback Inteligente</span>
      </div>
      <div class="ml-auto flex align-items-center">
        <span class="mr-3 font-medium">Ana Recrutadora</span>
        <div class="w-2rem h-2rem border-circle bg-blue-300 flex align-items-center justify-content-center">
          <i class="pi pi-user text-white"></i>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class HeaderComponent {}
