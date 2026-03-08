import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header flex align-items-center justify-content-between p-3 surface-card border-bottom-1 border-300">
      <div class="flex align-items-center">
        <span class="text-xl font-medium text-900">CIEE Platform</span>
      </div>
      <div class="flex align-items-center gap-3">
        <i class="pi pi-bell text-xl cursor-pointer"></i>
        <div class="flex align-items-center gap-2 cursor-pointer">
          <img src="https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff" class="w-2rem h-2rem border-circle" />
          <span class="font-medium text-900">Usuário Demo</span>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      height: 64px;
    }
  `]
})
export class HeaderComponent {}
