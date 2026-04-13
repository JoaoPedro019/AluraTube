import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="w-16rem h-full surface-card border-right-1 border-gray-200 overflow-y-auto">
      <div class="p-4">
        <div class="text-500 font-medium mb-3">MÓDULO 1: ENTREVISTAS</div>
        <nav class="flex flex-column gap-1">
          <a routerLink="/interviews" routerLinkActive="surface-100 font-bold" class="p-3 text-700 hover:surface-100 border-round transition-duration-150 cursor-pointer no-underline flex align-items-center">
            <i class="pi pi-calendar mr-2"></i> Agendamentos
          </a>
          <a routerLink="/recordings" routerLinkActive="surface-100 font-bold" class="p-3 text-700 hover:surface-100 border-round transition-duration-150 cursor-pointer no-underline flex align-items-center">
            <i class="pi pi-video mr-2"></i> Gravações
          </a>
        </nav>

        <div class="text-500 font-medium mb-3 mt-4">MÓDULO 2: FEEDBACK</div>
        <nav class="flex flex-column gap-1">
          <a routerLink="/feedback" routerLinkActive="surface-100 font-bold" class="p-3 text-700 hover:surface-100 border-round transition-duration-150 cursor-pointer no-underline flex align-items-center">
            <i class="pi pi-comments mr-2"></i> Feedback Contínuo
          </a>
          <a routerLink="/dashboard" routerLinkActive="surface-100 font-bold" class="p-3 text-700 hover:surface-100 border-round transition-duration-150 cursor-pointer no-underline flex align-items-center">
            <i class="pi pi-chart-bar mr-2"></i> Dashboard
          </a>
        </nav>
      </div>
    </aside>
  `,
  styles: [`
    :host { display: block; }
  `]
})
export class SidebarComponent {}
