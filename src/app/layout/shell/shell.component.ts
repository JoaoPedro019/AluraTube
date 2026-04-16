import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, SidebarComponent, HeaderComponent, RouterOutlet],
  template: `
    <div class="layout-wrapper">
      <app-header></app-header>
      <div class="layout-container flex mt-4rem h-calc">
        <app-sidebar class="w-16rem h-full border-right-1 surface-border"></app-sidebar>
        <main class="flex-1 p-4 overflow-auto">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .h-4rem { height: 4rem; }
    .mt-4rem { margin-top: 4rem; }
    .h-calc { height: calc(100vh - 4rem); }
  `]
})
export class ShellComponent {}
