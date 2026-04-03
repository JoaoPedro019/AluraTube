import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header flex align-items-center justify-content-between px-4 border-bottom-1 border-gray-200">
      <div class="flex align-items-center">
        <h1 class="text-xl font-bold text-primary mr-4">Plataforma CIEE</h1>
      </div>
      <div class="flex align-items-center">
        <span class="mr-3 font-medium">Carlos Recrutador</span>
        <i class="pi pi-user text-xl border-circle p-2 bg-gray-100"></i>
      </div>
    </header>
  `,
  styles: [`
    .header {
      height: 64px;
      background-color: var(--p-content-background);
    }
  `]
})
export class HeaderComponent {}
