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
    <p-toolbar styleClass="border-none bg-primary text-white p-2">
        <div class="p-toolbar-group-start">
            <span class="text-xl font-bold">CIEE AI Platform</span>
        </div>
        <div class="p-toolbar-group-end">
            <p-button icon="pi pi-bell" [text]="true" styleClass="text-white mr-2"></p-button>
            <p-avatar label="JS" shape="circle" styleClass="bg-white text-primary"></p-avatar>
        </div>
    </p-toolbar>
  `
})
export class HeaderComponent {}
