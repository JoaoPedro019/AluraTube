import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [severity]="getSeverity()" [value]="getValue()" [icon]="getIcon()"></p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment?: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';

  getSeverity(): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (this.sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEUTRAL': return 'info';
      case 'NEGATIVE': return 'danger';
      default: return 'secondary';
    }
  }

  getValue(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'Positivo';
      case 'NEUTRAL': return 'Neutro';
      case 'NEGATIVE': return 'Negativo';
      default: return 'N/A';
    }
  }

  getIcon(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'pi pi-smile';
      case 'NEUTRAL': return 'pi pi-meh';
      case 'NEGATIVE': return 'pi pi-frown';
      default: return 'pi pi-question-circle';
    }
  }
}
