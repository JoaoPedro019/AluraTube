import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, SidebarComponent],
  template: `
    <div class="layout-wrapper flex flex-column h-screen overflow-hidden">
      <app-header />
      <div class="layout-main-container flex flex-grow-1">
        <app-sidebar />
        <div class="layout-main flex-grow-1 p-4 overflow-y-auto">
          <router-outlet />
        </div>
      </div>
    </div>
  `,
  styles: [`
    .layout-wrapper {
      background-color: var(--surface-ground);
    }
  `]
})
export class ShellComponent {}
