import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="sidebar surface-card shadow-1 py-4 px-2" style="width: 250px; height: calc(100vh - 60px);">
      <nav>
        <ul class="list-none p-0 m-0">
          <li class="mb-2">
            <a routerLink="/dashboard" routerLinkActive="active" class="flex align-items-center p-3 border-round text-700 hover:surface-100 transition-duration-150 cursor-pointer no-underline">
              <i class="pi pi-home mr-3 text-lg"></i>
              <span class="font-medium">Dashboard</span>
            </a>
          </li>
          <li class="mb-2">
             <div class="px-3 pt-2 pb-1 text-400 font-bold text-xs uppercase">Entrevistas</div>
            <a routerLink="/interviews" routerLinkActive="active" class="flex align-items-center p-3 border-round text-700 hover:surface-100 transition-duration-150 cursor-pointer no-underline">
              <i class="pi pi-video mr-3 text-lg"></i>
              <span class="font-medium">Agendas</span>
            </a>
          </li>
          <li class="mb-2">
            <div class="px-3 pt-2 pb-1 text-400 font-bold text-xs uppercase">Feedback</div>
            <a routerLink="/feedbacks" routerLinkActive="active" class="flex align-items-center p-3 border-round text-700 hover:surface-100 transition-duration-150 cursor-pointer no-underline">
              <i class="pi pi-comments mr-3 text-lg"></i>
              <span class="font-medium">Feedback Contínuo</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  `,
  styles: [`
    .sidebar {
      position: fixed;
      top: 60px;
      left: 0;
      bottom: 0;
    }
    .active {
        background-color: var(--primary-50);
        color: var(--primary-700) !important;
    }
  `]
})
export class SidebarComponent {}
