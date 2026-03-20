import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="w-16rem h-full border-right-1 border-300 bg-gray-50 flex flex-column py-4">
      <nav class="flex flex-column gap-1 px-2">
        <a routerLink="/dashboard" routerLinkActive="bg-white text-primary border-round-md shadow-1" class="flex align-items-center p-3 text-700 no-underline transition-colors hover:bg-white hover:border-round-md">
          <i class="pi pi-home mr-3"></i>
          <span class="font-medium">Dashboard</span>
        </a>

        <div class="text-xs font-bold text-400 mt-4 mb-2 px-3 uppercase">Entrevistas</div>

        <a routerLink="/interviews" routerLinkActive="bg-white text-primary border-round-md shadow-1" class="flex align-items-center p-3 text-700 no-underline transition-colors hover:bg-white hover:border-round-md">
          <i class="pi pi-calendar mr-3"></i>
          <span class="font-medium">Agendas</span>
        </a>
        <a routerLink="/recordings" routerLinkActive="bg-white text-primary border-round-md shadow-1" class="flex align-items-center p-3 text-700 no-underline transition-colors hover:bg-white hover:border-round-md">
          <i class="pi pi-video mr-3"></i>
          <span class="font-medium">Gravações</span>
        </a>
        <a routerLink="/ai-feedback" routerLinkActive="bg-white text-primary border-round-md shadow-1" class="flex align-items-center p-3 text-700 no-underline transition-colors hover:bg-white hover:border-round-md">
          <i class="pi pi-sparkles mr-3"></i>
          <span class="font-medium">Insights IA</span>
        </a>

        <div class="text-xs font-bold text-400 mt-4 mb-2 px-3 uppercase">Feedback</div>

        <a routerLink="/feedbacks" routerLinkActive="bg-white text-primary border-round-md shadow-1" class="flex align-items-center p-3 text-700 no-underline transition-colors hover:bg-white hover:border-round-md">
          <i class="pi pi-comments mr-3"></i>
          <span class="font-medium">Lista Feedbacks</span>
        </a>
        <a routerLink="/sentiment" routerLinkActive="bg-white text-primary border-round-md shadow-1" class="flex align-items-center p-3 text-700 no-underline transition-colors hover:bg-white hover:border-round-md">
          <i class="pi pi-heart-fill mr-3"></i>
          <span class="font-medium">Análise Sentimento</span>
        </a>
      </nav>
    </aside>
  `
})
export class SidebarComponent {}
