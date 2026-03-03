import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [value]="classification" [severity]="getSeverity()" [icon]="getIcon()"></p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';

  getSeverity(): "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined {
    switch (this.classification) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'info';
      default: return 'secondary';
    }
  }

  getIcon(): string {
    switch (this.classification) {
      case 'POSITIVE': return 'pi pi-check-circle';
      case 'NEGATIVE': return 'pi pi-exclamation-triangle';
      case 'NEUTRAL': return 'pi pi-info-circle';
      default: return 'pi pi-question-circle';
    }
  }
}
