import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="sidebar">
      <nav>
        <ul>
          <li><a routerLink="/dashboard" routerLinkActive="active"><i class="pi pi-chart-bar"></i> Dashboard</a></li>
          <li><a routerLink="/interview/schedule" routerLinkActive="active"><i class="pi pi-calendar"></i> Entrevistas</a></li>
          <li><a routerLink="/feedback" routerLinkActive="active"><i class="pi pi-comment"></i> Feedbacks</a></li>
          <li><a routerLink="/recording" routerLinkActive="active"><i class="pi pi-video"></i> Gravações</a></li>
        </ul>
      </nav>
    </div>
  `,
  styles: [`
    .sidebar {
        width: 250px;
        background-color: var(--surface-card);
        border-right: 1px solid var(--surface-border);
        padding: 1rem;
    }
    nav ul {
        list-style: none;
        padding: 0;
    }
    nav li {
        margin-bottom: 1rem;
    }
    nav a {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        text-decoration: none;
        color: var(--text-color);
        padding: 0.5rem;
        border-radius: 4px;
        transition: background-color 0.2s;
    }
    nav a.active {
        background-color: var(--primary-color);
        color: var(--primary-color-text);
    }
    nav a:hover:not(.active) {
        background-color: var(--surface-hover);
    }
  `]
})
export class SidebarComponent {}
