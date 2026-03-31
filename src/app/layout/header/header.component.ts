import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, InputTextModule, BadgeModule, AvatarModule],
  template: `
    <header class="bg-white border-bottom-1 border-gray-100 px-4 h-5rem flex align-items-center justify-content-between">
      <div class="flex-1 max-w-20rem">
        <span class="p-input-icon-left w-full">
          <i class="pi pi-search text-gray-400"></i>
          <input type="text" pInputText placeholder="Buscar estudantes ou feedbacks..." class="w-full bg-gray-50 border-none border-round-lg p-3 text-sm focus:ring-2 focus:ring-blue-100" />
        </span>
      </div>

      <div class="flex align-items-center gap-4">
        <div class="flex gap-3">
          <button class="relative bg-transparent border-none p-2 cursor-pointer text-gray-500 hover:text-blue-600 transition-colors">
            <i class="pi pi-bell text-xl"></i>
            <p-badge [value]="'3'" severity="danger" styleClass="absolute top-0 right-0 scale-75"></p-badge>
          </button>
          <button class="bg-transparent border-none p-2 cursor-pointer text-gray-500 hover:text-blue-600 transition-colors">
            <i class="pi pi-cog text-xl"></i>
          </button>
        </div>

        <div class="flex align-items-center gap-2 pl-4 border-left-1 border-gray-100">
          <p-avatar image="https://i.pravatar.cc/150?u=ana.souza@ciee.com" shape="circle" size="normal"></p-avatar>
          <div class="flex flex-column text-xs hidden lg:flex">
            <span class="font-bold">Ana Souza</span>
            <span class="text-secondary">Recrutadora CIEE</span>
          </div>
          <i class="pi pi-chevron-down text-xs text-gray-400 ml-1"></i>
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {}
