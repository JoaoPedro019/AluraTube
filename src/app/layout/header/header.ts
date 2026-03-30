import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header flex align-items-center justify-content-between px-6 border-bottom-1 surface-border bg-surface-card">
      <div class="flex align-items-center gap-2">
        <i class="pi pi-bars text-xl text-600 cursor-pointer lg:hidden"></i>
        <span class="text-xl font-medium text-800">CIEE Platform</span>
      </div>

      <div class="flex align-items-center gap-4">
        <div class="flex flex-column text-right mr-2">
          <span class="font-bold text-900">Mariana Silveira</span>
          <span class="text-xs text-600">Recrutadora CIEE</span>
        </div>
        <div class="w-2.5rem h-2.5rem border-circle bg-primary flex align-items-center justify-content-center text-white font-bold">
          MS
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header { height: 72px; width: 100%; position: sticky; top: 0; z-index: 1000; }
  `]
})
export class HeaderComponent {}
