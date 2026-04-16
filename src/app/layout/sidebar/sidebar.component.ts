import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="sidebar p-3">
      <div class="menu-category font-bold text-sm text-500 uppercase mb-2">Módulo 1: Entrevistas</div>
      <ul class="list-none p-0 m-0 mb-4">
        <li>
          <a routerLink="/interviews" routerLinkActive="active" class="flex align-items-center p-3 text-700 hover:surface-100 border-round transition-colors transition-duration-150 cursor-pointer text-decoration-none">
            <i class="pi pi-calendar mr-2"></i>
            <span class="font-medium">Agendamento</span>
          </a>
        </li>
      </ul>

      <div class="menu-category font-bold text-sm text-500 uppercase mb-2">Módulo 2: Feedback</div>
      <ul class="list-none p-0 m-0">
        <li>
          <a routerLink="/dashboard" routerLinkActive="active" class="flex align-items-center p-3 text-700 hover:surface-100 border-round transition-colors transition-duration-150 cursor-pointer text-decoration-none">
            <i class="pi pi-chart-bar mr-2"></i>
            <span class="font-medium">Dashboard</span>
          </a>
        </li>
        <li>
          <a routerLink="/feedback" routerLinkActive="active" class="flex align-items-center p-3 text-700 hover:surface-100 border-round transition-colors transition-duration-150 cursor-pointer text-decoration-none">
            <i class="pi pi-comments mr-2"></i>
            <span class="font-medium">Feedbacks</span>
          </a>
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .active {
      background-color: var(--primary-color) !important;
      color: var(--primary-color-text) !important;
    }
  `]
})
export class SidebarComponent {}
