import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="flex align-items-center justify-content-between px-4 py-2 border-bottom-1 border-300 surface-card fixed top-0 left-0 right-0 z-5" style="height: 60px;">
      <div class="flex align-items-center">
        <img src="https://www.ciee.org.br/wp-content/themes/ciee-portal/img/ciee-logo.png" alt="CIEE Logo" height="30" class="mr-3">
        <span class="text-xl font-bold text-primary">Plataforma de Feedback & IA</span>
      </div>
      <div class="flex align-items-center gap-3">
        <div class="flex align-items-center">
          <i class="pi pi-bell text-xl mr-3 text-700 cursor-pointer"></i>
          <div class="flex align-items-center gap-2">
            <span class="font-medium text-900">João Gestor</span>
            <div class="w-2rem h-2rem border-circle bg-primary flex align-items-center justify-content-center text-white">JG</div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class HeaderComponent {}
