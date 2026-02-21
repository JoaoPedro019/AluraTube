import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuModule } from 'primeng/menu';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MenuModule],
  template: `
    <div class="sidebar-container">
      <p-menu [model]="items" styleClass="w-full"></p-menu>
    </div>
  `,
  styles: [`
    .sidebar-container { height: 100%; width: 250px; border-right: 1px solid var(--p-content-border-color); }
    ::ng-deep .p-menu { border: none !important; width: 100% !important; }
  `]
})
export class SidebarComponent {
  items = [
    { label: 'Dashboard', icon: 'pi pi-chart-bar', routerLink: '/dashboard' },
    { label: 'Entrevistas', icon: 'pi pi-video', routerLink: '/interviews' },
    { label: 'Feedbacks', icon: 'pi pi-comments', routerLink: '/feedbacks' },
    { label: 'Gravações', icon: 'pi pi-play', routerLink: '/recordings' }
  ];
}
