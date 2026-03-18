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
    <div class="flex flex-column h-screen">
        <app-header></app-header>
        <div class="flex flex-1 overflow-hidden">
            <app-sidebar></app-sidebar>
            <main class="flex-1 overflow-auto p-4 bg-gray-50">
                <router-outlet></router-outlet>
            </main>
        </div>
    </div>
  `
})
export class ShellComponent {}
