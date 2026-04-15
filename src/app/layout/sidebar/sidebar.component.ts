import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <div class="layout-sidebar p-3">
      <ul class="list-none p-0 m-0">
        <li class="mb-2">
          <a routerLink="/dashboard" routerLinkActive="surface-200" class="flex align-items-center p-3 border-round text-700 hover:surface-100 transition-duration-150 cursor-pointer no-underline">
            <i class="pi pi-home mr-2"></i>
            <span class="font-medium">Dashboard</span>
          </a>
        </li>
        <li class="mb-2">
          <a routerLink="/interviews" routerLinkActive="surface-200" class="flex align-items-center p-3 border-round text-700 hover:surface-100 transition-duration-150 cursor-pointer no-underline">
            <i class="pi pi-video mr-2"></i>
            <span class="font-medium">Entrevistas</span>
          </a>
        </li>
        <li class="mb-2">
          <a routerLink="/feedback" routerLinkActive="surface-200" class="flex align-items-center p-3 border-round text-700 hover:surface-100 transition-duration-150 cursor-pointer no-underline">
            <i class="pi pi-comments mr-2"></i>
            <span class="font-medium">Feedbacks</span>
          </a>
        </li>
      </ul>
    </div>
  `
})
export class SidebarComponent {}
