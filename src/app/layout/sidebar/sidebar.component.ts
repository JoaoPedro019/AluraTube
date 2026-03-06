import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar h-full fixed left-0 top-0 pt-8 flex flex-column border-right-1 border-300 surface-card" style="width: 250px; margin-top: 60px;">
      <div class="flex flex-column gap-2 px-3 py-4">
        <h3 class="text-600 text-xs font-bold uppercase mb-2 px-2">Dashboard</h3>
        <a routerLink="/dashboard" routerLinkActive="surface-hover text-primary font-bold" class="flex align-items-center p-3 border-round text-700 hover:surface-hover transition-colors transition-duration-150 cursor-pointer no-underline">
          <i class="pi pi-chart-bar mr-3"></i>
          <span>Overview</span>
        </a>

        <h3 class="text-600 text-xs font-bold uppercase mt-4 mb-2 px-2">Entrevistas (Módulo 1)</h3>
        <a routerLink="/interview/schedule" routerLinkActive="surface-hover text-primary font-bold" class="flex align-items-center p-3 border-round text-700 hover:surface-hover transition-colors transition-duration-150 cursor-pointer no-underline">
          <i class="pi pi-calendar mr-3"></i>
          <span>Agendamentos</span>
        </a>
        <a routerLink="/interview/recordings" routerLinkActive="surface-hover text-primary font-bold" class="flex align-items-center p-3 border-round text-700 hover:surface-hover transition-colors transition-duration-150 cursor-pointer no-underline">
          <i class="pi pi-video mr-3"></i>
          <span>Gravações</span>
        </a>

        <h3 class="text-600 text-xs font-bold uppercase mt-4 mb-2 px-2">Feedback (Módulo 2)</h3>
        <a routerLink="/feedback/list" routerLinkActive="surface-hover text-primary font-bold" class="flex align-items-center p-3 border-round text-700 hover:surface-hover transition-colors transition-duration-150 cursor-pointer no-underline">
          <i class="pi pi-comments mr-3"></i>
          <span>Feedbacks</span>
        </a>
        <a routerLink="/sentiment/analyzer" routerLinkActive="surface-hover text-primary font-bold" class="flex align-items-center p-3 border-round text-700 hover:surface-hover transition-colors transition-duration-150 cursor-pointer no-underline">
          <i class="pi pi-bolt mr-3"></i>
          <span>Análise Real-time</span>
        </a>
      </div>
    </aside>
  `,
  styles: [`
    :host { display: block; }
    .sidebar { height: calc(100vh - 60px) !important; overflow-y: auto; }
  `]
})
export class SidebarComponent {}
