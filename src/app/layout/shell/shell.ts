import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, HeaderComponent],
  template: `
    <div class="layout-wrapper">
      <app-header></app-header>
      <div class="layout-main-container">
        <app-sidebar></app-sidebar>
        <div class="layout-content">
          <router-outlet></router-outlet>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .layout-wrapper {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
    }
    .layout-main-container {
        display: flex;
        flex: 1;
    }
    .layout-content {
        flex: 1;
        padding: 2rem;
        background-color: var(--surface-ground);
    }
  `]
})
export class ShellComponent {}
