import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [severity]="getSeverity()" [value]="label || classification">
      <i class="pi" [ngClass]="getIcon()" style="margin-right: 0.25rem"></i>
    </p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() classification: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
  @Input() label?: string;

  getSeverity(): "success" | "danger" | "info" | "secondary" | "warn" | undefined {
    switch (this.classification) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      case 'NEUTRAL': return 'info';
      default: return 'info';
    }
  }

  getIcon() {
    switch (this.classification) {
      case 'POSITIVE': return 'pi-smile';
      case 'NEGATIVE': return 'pi-frown';
      case 'NEUTRAL': return 'pi-meh';
      default: return 'pi-meh';
    }
  }
}
