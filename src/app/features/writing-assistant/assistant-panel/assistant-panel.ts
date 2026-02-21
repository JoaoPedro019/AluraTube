import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageModule } from 'primeng/message';

@Component({
  selector: 'app-writing-assistant',
  standalone: true,
  imports: [CommonModule, MessageModule],
  template: `
    <div class="assistant-panel p-3 border-1 border-300 border-round bg-yellow-50">
      <h4 class="mt-0 mb-2"><i class="pi pi-sparkles"></i> Assistente de Redação</h4>
      <div *ngIf="suggestions.length > 0; else noSuggestions">
        <p-message *ngFor="let s of suggestions" severity="info" [text]="s" styleClass="mb-2 w-full"></p-message>
      </div>
      <ng-template #noSuggestions>
        <p class="text-sm text-600 m-0">Continue escrevendo para receber sugestões...</p>
      </ng-template>
    </div>
  `
})
export class WritingAssistantComponent {
  @Input() suggestions: string[] = [];
}
