import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChipModule } from 'primeng/chip';
import { PanelModule } from 'primeng/panel';

@Component({
  selector: 'app-insights-panel',
  standalone: true,
  imports: [CommonModule, ChipModule, PanelModule],
  template: `
    <p-panel header="Pontos Fortes" styleClass="mb-3">
      <ul>
        <li *ngFor="let s of strengths">{{ s }}</li>
      </ul>
    </p-panel>
    <p-panel header="Áreas de Melhoria" styleClass="mb-3">
      <ul>
        <li *ngFor="let i of improvements">{{ i }}</li>
      </ul>
    </p-panel>
    <p-panel header="Palavras-chave">
      <div class="flex flex-wrap gap-2">
        <p-chip *ngFor="let k of keywords" [label]="k"></p-chip>
      </div>
    </p-panel>
  `
})
export class InsightsPanelComponent {
  @Input() strengths: string[] = [];
  @Input() improvements: string[] = [];
  @Input() keywords: string[] = [];
}
