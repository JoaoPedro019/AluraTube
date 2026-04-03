import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar h-full flex flex-column border-right-1 border-gray-200">
      <nav class="flex-1 mt-4">
        <ul class="list-none p-0 m-0">
          <li *ngFor="let item of menuItems">
            <a [routerLink]="item.routerLink"
               routerLinkActive="active-link"
               class="flex align-items-center p-3 text-700 hover:surface-100 transition-colors no-underline">
              <i [class]="'pi mr-3 ' + item.icon"></i>
              <span>{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
      <div class="p-4 border-top-1 border-gray-200">
        <button class="w-full flex align-items-center p-3 text-700 hover:surface-100 transition-colors border-none bg-transparent cursor-pointer">
          <i class="pi pi-sign-out mr-3"></i>
          <span>Sair</span>
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 240px;
      background-color: var(--p-content-background);
    }
    .active-link {
      background-color: var(--p-primary-color-transparent);
      color: var(--p-primary-color) !important;
      border-right: 3px solid var(--p-primary-color);
    }
  `]
})
export class SidebarComponent {
  menuItems = [
    { label: 'Dashboard', icon: 'pi-home', routerLink: '/dashboard' },
    { label: 'Entrevistas', icon: 'pi-calendar', routerLink: '/interviews' },
    { label: 'Feedbacks', icon: 'pi-comments', routerLink: '/feedback' },
    { label: 'Recursos Humanos', icon: 'pi-users', routerLink: '/users' }
  ];
}
