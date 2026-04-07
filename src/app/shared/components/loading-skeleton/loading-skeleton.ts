import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule, SkeletonModule],
  template: `
    <div [class]="styleClass">
      <div *ngIf="type === 'list'" class="flex flex-column gap-3">
        <div *ngFor="let i of [1,2,3,4,5]" class="flex align-items-center gap-3">
          <p-skeleton shape="circle" size="3rem" />
          <div class="flex-grow-1">
            <p-skeleton width="30%" height="1rem" class="mb-2" />
            <p-skeleton width="70%" height="0.8rem" />
          </div>
        </div>
      </div>
      <div *ngIf="type === 'card'" class="grid">
        <div *ngFor="let i of [1,2,3]" class="col-12 md:col-4 p-3">
          <p-skeleton height="200px" />
        </div>
      </div>
    </div>
  `
})
export class LoadingSkeletonComponent {
  @Input() type: 'list' | 'card' = 'list';
  @Input() styleClass: string = '';
}
