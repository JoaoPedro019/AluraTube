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
    <div class="h-full border-right-1 surface-border surface-card" style="width: 250px">
        <p-menu [model]="items" styleClass="w-full border-none"></p-menu>
    </div>
  `
})
export class SidebarComponent {
  items: MenuItem[] = [
    {
      label: 'Módulo 1: Entrevistas',
      items: [
        { label: 'Minhas Entrevistas', icon: 'pi pi-calendar', routerLink: '/interviews' },
        { label: 'Gravações', icon: 'pi pi-video', routerLink: '/recordings' },
        { label: 'Feedback IA', icon: 'pi pi-sparkles', routerLink: '/ai-feedback' }
      ]
    },
    {
      label: 'Módulo 2: Feedback Contínuo',
      items: [
        { label: 'Feedbacks', icon: 'pi pi-comment', routerLink: '/feedbacks' },
        { label: 'Dashboard', icon: 'pi pi-chart-bar', routerLink: '/dashboard' },
        { label: 'Sentimento', icon: 'pi pi-heart', routerLink: '/sentiment' }
      ]
    }
  ];
}
