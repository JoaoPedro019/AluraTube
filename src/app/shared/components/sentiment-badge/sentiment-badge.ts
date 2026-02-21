import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [CommonModule, TagModule],
  template: `
    <p-tag [severity]="getSeverity()" [value]="label" [icon]="getIcon()"></p-tag>
  `
})
export class SentimentBadgeComponent {
  @Input() sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' | undefined;
  @Input() label: string = '';

  getSeverity(): 'success' | 'secondary' | 'danger' {
    switch (this.sentiment) {
      case 'POSITIVE': return 'success';
      case 'NEGATIVE': return 'danger';
      default: return 'secondary';
    }
  }

  getIcon(): string {
    switch (this.sentiment) {
      case 'POSITIVE': return 'pi pi-thumbs-up';
      case 'NEGATIVE': return 'pi pi-thumbs-down';
      default: return 'pi pi-minus';
    }
  }
}
