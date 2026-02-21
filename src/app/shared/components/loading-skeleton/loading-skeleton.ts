import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule, SkeletonModule],
  template: `
    <div *ngIf="type === 'list'">
      <div class="mb-3" *ngFor="let i of [1,2,3]">
        <p-skeleton width="100%" height="2rem" styleClass="mb-2"></p-skeleton>
        <p-skeleton width="75%"></p-skeleton>
      </div>
    </div>
    <div *ngIf="type === 'card'">
      <p-skeleton width="100%" height="150px"></p-skeleton>
    </div>
  `
})
export class LoadingSkeletonComponent {
  @Input() type: 'list' | 'card' = 'list';
}
