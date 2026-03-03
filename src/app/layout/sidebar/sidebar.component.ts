import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, MenuModule],
  template: `
    <div class="layout-sidebar">
      <div class="sidebar-logo">
        <img src="https://www.ciee.org.br/assets/img/logo-ciee-white.png" alt="CIEE Logo" height="40" />
      </div>
      <p-menu [model]="items" styleClass="w-full"></p-menu>
    </div>
  `,
  styles: [`
    .layout-sidebar {
      width: 250px;
      height: 100vh;
      background-color: #003366;
      color: white;
      padding: 1rem;
    }
    .sidebar-logo {
      padding: 1.5rem 0;
      text-align: center;
    }
    :host ::ng-deep .p-menu {
      background: transparent;
      border: none;
      width: 100%;
    }
    :host ::ng-deep .p-menuitem-link {
      color: rgba(255, 255, 255, 0.7) !important;
    }
    :host ::ng-deep .p-menuitem-link:hover {
      background: rgba(255, 255, 255, 0.1) !important;
      color: white !important;
    }
    :host ::ng-deep .p-menuitem-text {
        color: inherit !important;
    }
    :host ::ng-deep .p-menuitem-icon {
        color: inherit !important;
    }
  `]
})
export class SidebarComponent {
  items: MenuItem[] = [
    { label: 'Dashboard', icon: 'pi pi-chart-bar', routerLink: '/dashboard' },
    { label: 'Entrevistas', icon: 'pi pi-video', routerLink: '/interviews' },
    { label: 'Feedbacks', icon: 'pi pi-comment', routerLink: '/feedbacks' },
    { label: 'Sentimento', icon: 'pi pi-heart', routerLink: '/sentiment' }
  ];
}
