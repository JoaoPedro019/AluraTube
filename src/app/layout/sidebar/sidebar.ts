import { Component } from '@angular/core';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MenuModule],
  template: `
    <div class="layout-sidebar p-3">
        <p-menu [model]="items" styleClass="w-full"></p-menu>
    </div>
  `,
  styles: [`
    .layout-sidebar {
      width: 250px;
      height: calc(100vh - 65px);
      border-right: 1px solid var(--surface-border);
      background-color: var(--surface-card);
    }
  `]
})
export class SidebarComponent {
  items: MenuItem[] = [
    {
      label: 'Módulo 1: Entrevistas',
      items: [
        { label: 'Agenda', icon: 'pi pi-calendar', routerLink: '/interviews' },
        { label: 'Gravações', icon: 'pi pi-video', routerLink: '/recordings' },
        { label: 'Feedback IA', icon: 'pi pi-sparkles', routerLink: '/ai-feedback' }
      ]
    },
    {
      label: 'Módulo 2: Feedback',
      items: [
        { label: 'Dashboard', icon: 'pi pi-chart-bar', routerLink: '/dashboard' },
        { label: 'Feedbacks', icon: 'pi pi-comment', routerLink: '/feedbacks' },
        { label: 'Análise de Sentimento', icon: 'pi pi-heart', routerLink: '/sentiment' }
      ]
    }
  ];
}
