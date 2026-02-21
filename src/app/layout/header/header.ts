import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolbarModule } from 'primeng/toolbar';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ToolbarModule, ButtonModule, AvatarModule],
  template: `
    <p-toolbar styleClass="header-toolbar">
      <div class="p-toolbar-group-start">
        <h3 class="m-0">CIEE Feedback AI</h3>
      </div>
      <div class="p-toolbar-group-end">
        <p-button icon="pi pi-bell" [text]="true" [rounded]="true" styleClass="mr-2"></p-button>
        <p-avatar label="AU" shape="circle"></p-avatar>
      </div>
    </p-toolbar>
  `,
  styles: [`
    :host { display: block; }
    .header-toolbar { border-radius: 0; border: none; border-bottom: 1px solid var(--p-content-border-color); }
  `]
})
export class HeaderComponent {}
