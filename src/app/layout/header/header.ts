import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  template: `
    <header class="layout-header p-shadow-2">
      <div class="header-left">
        <a routerLink="/" class="header-logo">CIEE Platform</a>
      </div>
      <div class="header-right">
        <span class="user-info">Recrutador Maria Gestora</span>
        <i class="pi pi-user p-ml-2"></i>
      </div>
    </header>
  `,
  styles: [`
    .layout-header {
      position: fixed;
      width: 100%;
      height: 5rem;
      z-index: 999;
      background-color: var(--surface-card);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      border-bottom: 1px solid var(--surface-border);
    }
    .header-logo {
      font-size: 1.5rem;
      font-weight: bold;
      color: var(--primary-color);
      text-decoration: none;
    }
    .user-info {
        font-weight: 500;
        margin-right: 0.5rem;
    }
  `]
})
export class HeaderComponent {}
