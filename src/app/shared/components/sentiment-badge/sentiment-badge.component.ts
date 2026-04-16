import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [value]="label" [severity]="severity" [icon]="icon"></p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' | undefined;

  get label(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'Positivo';
      case 'NEGATIVE': return 'Negativo';
      case 'NEUTRAL': return 'Neutro';
      default: return 'Indefinido';
    }
  }

  get severity(): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (this.sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'info';
      default: return 'secondary';
    }
  }

  get icon(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'pi pi-check-circle';
      case 'NEGATIVE': return 'pi pi-exclamation-circle';
      case 'NEUTRAL': return 'pi pi-info-circle';
      default: return 'pi pi-question-circle';
    }
  }
}
