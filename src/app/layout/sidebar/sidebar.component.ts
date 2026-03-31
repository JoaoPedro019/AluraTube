import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MenuModule],
  template: `
    <div class="sidebar h-full flex flex-column bg-white border-right-1 border-gray-200">
      <div class="p-4 flex align-items-center gap-2 border-bottom-1 border-gray-100">
        <div class="bg-blue-800 text-white border-round-sm w-3rem h-3rem flex align-items-center justify-content-center">
            <span class="text-xl font-bold">C</span>
        </div>
        <div>
          <span class="font-bold text-xl block text-blue-900">CIEE</span>
          <span class="text-xs text-secondary">Feedback Platform</span>
        </div>
      </div>

      <div class="flex-1 py-3 px-2 overflow-y-auto">
        <p-menu [model]="items" styleClass="w-full border-none"></p-menu>
      </div>

      <div class="p-3 border-top-1 border-gray-100 bg-gray-50 flex align-items-center gap-3">
        <div class="w-2rem h-2rem bg-blue-100 text-blue-800 border-round-circle flex align-items-center justify-content-center font-bold">
          AS
        </div>
        <div class="flex flex-column text-xs">
          <span class="font-bold">Ana Souza</span>
          <span class="text-secondary text-truncate" style="max-width: 120px">ana.souza@ciee.com</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host ::ng-deep {
      .p-menu {
        background: transparent;
      }
      .p-menuitem-link {
        border-radius: 8px;
        padding: 0.75rem 1rem;
        transition: all 0.2s;
        margin-bottom: 2px;

        &:hover {
          background: #f1f5f9;
        }
        &.p-active {
            background: #e0f2fe;
            color: #0369a1;
            .p-menuitem-icon { color: #0369a1; }
        }
      }
    }
  `]
})
export class SidebarComponent {
  items: MenuItem[] = [
    {
      label: 'Módulo 1: Entrevistas',
      items: [
        { label: 'Agendar Entrevistas', icon: 'pi pi-calendar', routerLink: '/interviews/schedule' },
        { label: 'Histórico e IA Feedback', icon: 'pi pi-chart-line', routerLink: '/interviews/feedback' }
      ]
    },
    {
      label: 'Módulo 2: Feedback Contínuo',
      items: [
        { label: 'Métricas & Dashboard', icon: 'pi pi-chart-bar', routerLink: '/dashboard' },
        { label: 'Gerenciar Feedbacks', icon: 'pi pi-comments', routerLink: '/feedback/list' },
        { label: 'Assistente de Redação', icon: 'pi pi-pencil', routerLink: '/feedback/writing-assistant' }
      ]
    }
  ];
}
