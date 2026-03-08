import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="sidebar p-3 h-full surface-card shadow-2">
      <div class="flex align-items-center mb-5">
        <span class="text-2xl font-bold text-primary">CIEE AI</span>
      </div>
      <ul class="list-none p-0 m-0 overflow-hidden">
        <li>
          <a routerLink="/dashboard" routerLinkActive="surface-hover" class="flex align-items-center cursor-pointer p-3 border-round text-700 transition-duration-150 transition-colors w-full">
            <i class="pi pi-home mr-2"></i>
            <span class="font-medium">Dashboard</span>
          </a>
        </li>
        <li>
          <a routerLink="/interviews" routerLinkActive="surface-hover" class="flex align-items-center cursor-pointer p-3 border-round text-700 transition-duration-150 transition-colors w-full">
            <i class="pi pi-calendar mr-2"></i>
            <span class="font-medium">Entrevistas</span>
          </a>
        </li>
        <li>
          <a routerLink="/feedback" routerLinkActive="surface-hover" class="flex align-items-center cursor-pointer p-3 border-round text-700 transition-duration-150 transition-colors w-full">
            <i class="pi pi-comments mr-2"></i>
            <span class="font-medium">Feedback Contínuo</span>
          </a>
        </li>
        <li>
          <a routerLink="/recordings" routerLinkActive="surface-hover" class="flex align-items-center cursor-pointer p-3 border-round text-700 transition-duration-150 transition-colors w-full">
            <i class="pi pi-video mr-2"></i>
            <span class="font-medium">Gravações</span>
          </a>
        </li>
        <li>
          <a routerLink="/sentiment" routerLinkActive="surface-hover" class="flex align-items-center cursor-pointer p-3 border-round text-700 transition-duration-150 transition-colors w-full">
            <i class="pi pi-chart-line mr-2"></i>
            <span class="font-medium">Análise de Sentimento</span>
          </a>
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .sidebar {
      width: 250px;
    }
  `]
})
export class SidebarComponent {}
