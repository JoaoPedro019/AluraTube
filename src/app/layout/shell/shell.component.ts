import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, SidebarComponent],
  template: `
    <div class="layout-wrapper flex flex-column h-screen overflow-hidden">
      <app-header></app-header>
      <div class="flex flex-row flex-grow-1 h-full overflow-hidden" style="margin-top: 60px;">
        <app-sidebar></app-sidebar>
        <main class="flex-grow-1 p-4 surface-ground overflow-y-auto" style="margin-left: 250px;">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    :host { display: block; height: 100vh; }
    .layout-wrapper { display: flex; flex-direction: column; height: 100%; }
  `]
})
export class ShellComponent {}
