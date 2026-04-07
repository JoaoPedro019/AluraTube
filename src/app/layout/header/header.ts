import { Component } from '@angular/core';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ToolbarModule, ButtonModule, AvatarModule],
  template: `
    <p-toolbar class="layout-header">
      <div class="p-toolbar-group-start">
        <h2 class="m-0">Plataforma CIEE</h2>
      </div>
      <div class="p-toolbar-group-end">
        <p-button icon="pi pi-bell" [rounded]="true" [text]="true" severity="secondary" />
        <p-avatar label="JD" shape="circle" class="ml-2" />
      </div>
    </p-toolbar>
  `,
  styles: [`
    .layout-header {
      border-radius: 0;
      border: none;
      border-bottom: 1px solid var(--surface-border);
      padding: 0.5rem 1.5rem;
    }
  `]
})
export class HeaderComponent {}
