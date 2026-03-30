import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="sidebar p-4 h-full border-right-1 surface-border bg-surface-900 text-white">
      <div class="flex align-items-center mb-6 px-3">
        <i class="pi pi-bolt text-primary text-3xl mr-3"></i>
        <h1 class="text-xl font-bold m-0">CIEE AI</h1>
      </div>

      <nav class="flex flex-column gap-2">
        <span class="text-xs font-semibold text-600 mb-2 uppercase px-3">Entrevistas</span>
        <a routerLink="/interviews" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-calendar mr-3"></i> Agenda
        </a>
        <a routerLink="/video-call" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-video mr-3"></i> Sala de Chamada
        </a>

        <span class="text-xs font-semibold text-600 my-2 uppercase px-3">Feedback</span>
        <a routerLink="/feedback" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-comments mr-3"></i> Feedbacks
        </a>
        <a routerLink="/dashboard" routerLinkActive="active-link" class="nav-item">
          <i class="pi pi-chart-bar mr-3"></i> Dashboard
        </a>
      </nav>
    </div>
  `,
  styles: [`
    .sidebar { width: 280px; }
    .nav-item {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      color: #94a3b8;
      text-decoration: none;
      transition: all 0.2s;
    }
    .nav-item:hover { background: rgba(255, 255, 255, 0.05); color: white; }
    .active-link { background: var(--primary-color) !important; color: white !important; }
  `]
})
export class SidebarComponent {}
