import { Component, Input } from '@angular/core';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-sentiment-badge',
  standalone: true,
  imports: [TagModule],
  template: `
    <p-tag [value]="label" [severity]="severity" [icon]="icon" />
  `
})
export class SentimentBadgeComponent {
  @Input() set sentiment(val: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE' | undefined) {
    if (!val) return;
    const config = {
      'POSITIVE': { label: 'Positivo', severity: 'success', icon: 'pi pi-check-circle' },
      'NEUTRAL': { label: 'Neutro', severity: 'secondary', icon: 'pi pi-info-circle' },
      'NEGATIVE': { label: 'Negativo', severity: 'warn', icon: 'pi pi-exclamation-circle' }
    } as const;
    const item = config[val];
    this.label = item.label;
    this.severity = item.severity;
    this.icon = item.icon;
  }

  label: string = 'Neutro';
  severity: "success" | "secondary" | "info" | "warn" | "danger" | "contrast" | undefined = 'secondary';
  icon: string = 'pi pi-info-circle';
}
