import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { HeaderComponent } from '../header/header';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterModule, HeaderComponent, SidebarComponent],
  template: `
    <div class="layout-wrapper">
      <app-header></app-header>
      <app-sidebar></app-sidebar>
      <div class="layout-main-container">
        <div class="layout-main">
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
      padding-top: 5rem;
      padding-left: 250px;
    }
    .layout-main {
      flex: 1;
      padding: 2rem;
    }
    @media (max-width: 991px) {
        .layout-main-container {
            padding-left: 0;
        }
    }
  `]
})
export class ShellComponent {}
