import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="header">
      <div class="logo">CIEE Platform</div>
      <div class="user-info">
        <span>Bem-vindo, Recrutador</span>
        <i class="pi pi-user p-2 border-circle surface-ground"></i>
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
    .logo {
        font-size: 1.5rem;
        font-weight: bold;
        color: var(--primary-color);
    }
    .user-info {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
  `]
})
export class HeaderComponent {}
