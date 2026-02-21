import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-permission-checker',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule],
  template: `
    <p-card header="Permissões Necessárias">
      <p>Precisamos de acesso à sua câmera e microfone para iniciar a entrevista.</p>
      <div class="flex justify-content-end gap-2">
        <p-button label="Solicitar Acesso" icon="pi pi-video" (onClick)="requestPermissions()"></p-button>
      </div>
    </p-card>
  `
})
export class PermissionCheckerComponent {
  @Output() granted = new EventEmitter<void>();

  async requestPermissions() {
    try {
      await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      this.granted.emit();
    } catch (err) {
      console.error('Permission denied', err);
    }
  }
}
