import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent],
  template: `
    <div class="layout-wrapper flex h-screen overflow-hidden bg-gray-50">
      <div class="sidebar-wrapper w-20rem flex-shrink-0 z-50">
        <app-sidebar></app-sidebar>
      </div>

      <div class="main-content flex flex-column flex-1 overflow-hidden relative">
        <app-header></app-header>

        <main class="flex-1 overflow-y-auto p-5 pb-8 relative">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .layout-wrapper {
      font-family: var(--font-family);
    }
  `]
})
export class ShellComponent {}
