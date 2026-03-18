import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-permission-checker',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule],
  template: `
    <p-card header="Permissões de Câmera e Microfone" styleClass="p-4">
      <p>Precisamos de acesso para iniciar a entrevista.</p>
      <div class="flex gap-2 mt-3">
        <p-button label="Conceder Acesso" (onClick)="requestPermissions.emit()" icon="pi pi-video"></p-button>
      </div>
    </p-card>
  `
})
export class PermissionCheckerComponent {
  @Output() requestPermissions = new EventEmitter<void>();
}
