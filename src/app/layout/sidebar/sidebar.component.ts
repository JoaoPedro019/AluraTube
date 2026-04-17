import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar w-16rem h-full fixed left-0 top-0 mt-4rem bg-surface-card border-right-1 border-300">
      <nav class="flex flex-column p-3 gap-2">
        <a routerLink="/dashboard" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-chart-bar mr-2"></i>
          <span>Dashboard</span>
        </a>
        <a routerLink="/interviews" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-video mr-2"></i>
          <span>Entrevistas</span>
        </a>
        <a routerLink="/feedback" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-comments mr-2"></i>
          <span>Feedback Contínuo</span>
        </a>
        <a routerLink="/recordings" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-video mr-2"></i>
          <span>Gravações</span>
        </a>
      </nav>
    </aside>
  `,
  styles: [`
    .sidebar {
      z-index: 4;
    }
    .nav-item {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      border-radius: 6px;
      color: var(--text-color);
      text-decoration: none;
      transition: background-color 0.2s;
    }
    .nav-item:hover {
      background-color: var(--surface-hover);
    }
    .active-link {
      background-color: var(--primary-color);
      color: var(--primary-color-text) !important;
    }
  `]
})
export class SidebarComponent {}
