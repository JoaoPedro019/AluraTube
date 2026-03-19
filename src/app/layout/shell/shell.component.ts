import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterModule, HeaderComponent, SidebarComponent],
  template: `
    <div class="layout-container min-h-screen flex flex-column">
      <app-header></app-header>
      <div class="flex flex-row mt-6 pt-1">
        <app-sidebar></app-sidebar>
        <main class="flex-1 p-5 surface-ground" style="margin-left: 250px;">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `
})
export class ShellComponent {}
