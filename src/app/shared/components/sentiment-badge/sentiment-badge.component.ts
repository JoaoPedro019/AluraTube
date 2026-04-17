import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [severity]="getSeverity()" [value]="label || classification" [icon]="getIcon()"></p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
  @Input() label?: string;

  getSeverity(): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (this.classification) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'warn';
      default: return 'info';
    }
  }

  getIcon() {
    switch (this.classification) {
      case 'POSITIVE': return 'pi pi-check-circle';
      case 'NEGATIVE': return 'pi pi-times-circle';
      case 'NEUTRAL': return 'pi pi-info-circle';
      default: return '';
    }
  }
}
