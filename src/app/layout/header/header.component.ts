import { Component } from '@angular/core';
import { ToolbarModule } from 'primeng/toolbar';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [ToolbarModule, AvatarModule, ButtonModule],
  template: `
    <p-toolbar styleClass="layout-header">
      <div class="p-toolbar-group-start">
        <h2 class="m-0">AI Feedback Platform</h2>
      </div>
      <div class="p-toolbar-group-end">
        <p-avatar image="https://primefaces.org/cdn/primeng/images/demo/avatar/amyelsner.png" shape="circle" class="mr-2"></p-avatar>
        <span class="font-bold">Admin CIEE</span>
        <p-button icon="pi pi-sign-out" [rounded]="true" [text]="true" severity="secondary" class="ml-2"></p-button>
      </div>
    </p-toolbar>
  `,
  styles: [`
    .layout-header {
      background-color: white;
      border-bottom: 1px solid #dee2e6;
      padding: 0.5rem 1.5rem;
    }
  `]
})
export class HeaderComponent {}
