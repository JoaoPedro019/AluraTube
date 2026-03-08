import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="layout-container flex h-screen overflow-hidden">
      <app-sidebar></app-sidebar>
      <div class="layout-content flex flex-column flex-1 overflow-hidden">
        <app-header></app-header>
        <main class="flex-1 p-4 overflow-y-auto surface-ground">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .layout-container {
      min-height: 100vh;
    }
  `]
})
export class ShellComponent {}
