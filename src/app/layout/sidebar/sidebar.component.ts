import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="sidebar">
      <div class="sidebar-logo">
        <h2>CIEE AI</h2>
      </div>
      <nav class="sidebar-nav">
        <ul>
          <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li><a routerLink="/interviews" routerLinkActive="active">Entrevistas</a></li>
          <li><a routerLink="/feedbacks" routerLinkActive="active">Feedbacks</a></li>
        </ul>
      </nav>
    </div>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      background-color: var(--surface-card);
      border-right: 1px solid var(--surface-border);
      padding: 1.5rem;
    }
    .sidebar-logo {
      margin-bottom: 2rem;
      text-align: center;
      color: var(--primary-color);
    }
    .sidebar-nav ul {
      list-style: none;
      padding: 0;
    }
    .sidebar-nav li {
      margin-bottom: 0.5rem;
    }
    .sidebar-nav a {
      display: block;
      padding: 0.75rem 1rem;
      text-decoration: none;
      color: var(--text-color);
      border-radius: 6px;
      transition: background 0.2s;
    }
    .sidebar-nav a:hover {
      background-color: var(--surface-hover);
    }
    .sidebar-nav a.active {
      background-color: var(--primary-color);
      color: white;
    }
  `]
})
export class SidebarComponent {}
