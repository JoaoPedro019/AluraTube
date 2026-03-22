import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  template: `
    <div class="layout-sidebar p-shadow-2">
      <div class="sidebar-content">
        <ul class="layout-menu">
          <li>
            <div class="menu-label">Módulo 1: Entrevistas</div>
            <ul>
              <li><a routerLink="/interviews" routerLinkActive="active" class="menu-item"><i class="pi pi-calendar"></i> Agendamentos</a></li>
              <li><a routerLink="/video-call/room/demo" routerLinkActive="active" class="menu-item"><i class="pi pi-video"></i> Videochamada</a></li>
              <li><a routerLink="/ai-feedback/1" routerLinkActive="active" class="menu-item"><i class="pi pi-chart-bar"></i> Feedback de IA</a></li>
            </ul>
          </li>
          <li>
            <div class="menu-label">Módulo 2: Feedback Contínuo</div>
            <ul>
              <li><a routerLink="/feedbacks" routerLinkActive="active" class="menu-item"><i class="pi pi-comments"></i> Meus Feedbacks</a></li>
              <li><a routerLink="/dashboard" routerLinkActive="active" class="menu-item"><i class="pi pi-desktop"></i> Dashboard</a></li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    .layout-sidebar {
      position: fixed;
      width: 250px;
      height: calc(100vh - 5rem);
      top: 5rem;
      left: 0;
      z-index: 999;
      background-color: var(--surface-card);
      border-right: 1px solid var(--surface-border);
      overflow-y: auto;
    }
    .sidebar-content {
      padding: 1.5rem;
    }
    .layout-menu {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .menu-label {
      text-transform: uppercase;
      font-weight: 700;
      font-size: 0.85rem;
      color: var(--text-color-secondary);
      margin-top: 1.5rem;
      margin-bottom: 0.5rem;
    }
    .menu-item {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      color: var(--text-color);
      text-decoration: none;
      border-radius: 6px;
      transition: background-color 0.2s;
    }
    .menu-item:hover {
        background-color: var(--surface-hover);
    }
    .menu-item.active {
        color: var(--primary-color);
        background-color: var(--primary-color-alpha-10, rgba(0, 123, 255, 0.1));
    }
    .menu-item i {
        margin-right: 0.5rem;
    }
  `]
})
export class SidebarComponent {}
