import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag
      [severity]="getSeverity()"
      [value]="label || classification"
      [icon]="getIcon()">
    </p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
  @Input() label?: string;

  getSeverity(): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (this.classification) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'info';
      default: return 'info';
    }
  }

  getIcon(): string {
    switch (this.classification) {
      case 'POSITIVE': return 'pi pi-thumbs-up';
      case 'NEGATIVE': return 'pi pi-thumbs-down';
      case 'NEUTRAL': return 'pi pi-minus-circle';
      default: return 'pi pi-info-circle';
    }
  }
}
