import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-permission-checker',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  template: `
    <div class="p-4 border-round surface-card flex flex-column align-items-center gap-3">
      <h3 class="m-0">Permissões de Câmera e Microfone</h3>
      <p class="text-500">Precisamos de acesso para iniciar a entrevista.</p>
      <div class="flex gap-2">
        <p-button label="Check Permissões" (onClick)="onCheck()"></p-button>
      </div>
    </div>
  `
})
export class PermissionCheckerComponent {
  @Output() granted = new EventEmitter<boolean>();
  onCheck() {
    this.granted.emit(true);
  }
}
