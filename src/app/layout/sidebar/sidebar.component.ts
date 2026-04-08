import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="w-full h-full flex flex-column bg-white shadow-1">
      <nav class="mt-2 flex-grow-1">
        <ul class="list-none p-0 m-0">
          <li>
            <a routerLink="/dashboard" routerLinkActive="active-link"
               class="flex align-items-center p-3 text-700 hover:surface-100 transition-colors transition-duration-150 cursor-pointer no-underline">
              <i class="pi pi-home mr-3 text-lg"></i>
              <span class="font-medium">Dashboard</span>
            </a>
          </li>
          <li>
            <a routerLink="/interviews" routerLinkActive="active-link"
               class="flex align-items-center p-3 text-700 hover:surface-100 transition-colors transition-duration-150 cursor-pointer no-underline">
              <i class="pi pi-video mr-3 text-lg"></i>
              <span class="font-medium">Entrevistas</span>
            </a>
          </li>
          <li>
            <a routerLink="/feedback/new" routerLinkActive="active-link"
               class="flex align-items-center p-3 text-700 hover:surface-100 transition-colors transition-duration-150 cursor-pointer no-underline">
              <i class="pi pi-comment mr-3 text-lg"></i>
              <span class="font-medium">Enviar Feedback</span>
            </a>
          </li>
        </ul>
      </nav>
      <div class="p-4 border-top-1 border-surface-200">
        <button class="w-full p-link flex align-items-center p-2 text-700 hover:surface-100 border-round transition-colors transition-duration-150">
          <i class="pi pi-sign-out mr-3 text-lg"></i>
          <span class="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  `,
  styles: [`
    :host {
      position: fixed;
      left: 0;
      top: 4rem;
      bottom: 0;
      width: 16rem;
      z-index: 100;
      background: white;
      border-right: 1px solid #e5e7eb;
    }
    .active-link {
      background-color: #f3f4f6;
      color: #3b82f6 !important;
      border-right: 4px solid #3b82f6;
    }
  `]
})
export class SidebarComponent {}
