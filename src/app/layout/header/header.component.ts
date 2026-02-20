import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  template: `
    <header class="header">
      <div class="header-left">
        <span class="page-title">Plataforma de Feedback CIEE</span>
      </div>
      <div class="header-right">
        <div class="user-info">
          <span>Olá, Administrador</span>
          <div class="avatar"></div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .header {
      height: 60px;
      background-color: var(--surface-card);
      border-bottom: 1px solid var(--surface-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
    }
    .page-title {
      font-weight: 600;
      font-size: 1.1rem;
    }
    .user-info {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background-color: var(--primary-color);
    }
  `]
})
export class HeaderComponent {}
