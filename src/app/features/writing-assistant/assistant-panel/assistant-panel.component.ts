import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-assistant-panel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card p-4 border-round surface-card border-1 border-gray-200">
        <h3>Assistente de Redação IA</h3>
        <p class="text-600">Sugestões inteligentes para melhorar a clareza e objetividade do seu feedback.</p>
        <div class="flex flex-column gap-2 mt-3">
            <div class="p-3 bg-blue-50 border-round border-left-3 border-blue-500">
                <span class="text-xs font-bold text-blue-700">CLAREZA</span>
                <p class="m-0 text-sm italic">"Considere usar termos mais diretos para descrever o atraso."</p>
            </div>
            <div class="p-3 bg-green-50 border-round border-left-3 border-green-500">
                <span class="text-xs font-bold text-green-700">POSITIVIDADE</span>
                <p class="m-0 text-sm italic">"Equilibre a crítica com um ponto positivo observado."</p>
            </div>
        </div>
    </div>
  `
})
export class AssistantPanelComponent {}
