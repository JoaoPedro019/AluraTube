import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { PermissionCheckerComponent } from '../../../shared/components/permission-checker/permission-checker';

@Component({
  selector: 'app-waiting-room',
  standalone: true,
  imports: [CommonModule, ButtonModule, PermissionCheckerComponent],
  template: `
    <div class="flex flex-column align-items-center justify-content-center h-full">
      <h1>Sala de Espera</h1>
      <app-permission-checker (granted)="onPermissionsGranted()"></app-permission-checker>
      <p-button *ngIf="permissionsGranted" label="Entrar na Entrevista"
        icon="pi pi-sign-in" severity="success" (onClick)="join.emit()" class="mt-4"></p-button>
    </div>
  `
})
export class WaitingRoomComponent {
  @Output() join = new EventEmitter<void>();
  permissionsGranted = false;

  onPermissionsGranted() { this.permissionsGranted = true; }
}
