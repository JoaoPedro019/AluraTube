import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule, SkeletonModule],
  template: `
    <div class="p-4 bg-white border-round-lg shadow-1" *ngFor="let i of [1,2,3]">
      <div class="flex mb-3">
        <p-skeleton shape="circle" size="4rem" class="mr-2"></p-skeleton>
        <div class="flex-1">
          <p-skeleton width="10rem" class="mb-2"></p-skeleton>
          <p-skeleton width="5rem" class="mb-2"></p-skeleton>
          <p-skeleton height=".5rem"></p-skeleton>
        </div>
      </div>
      <p-skeleton width="100%" height="150px"></p-skeleton>
    </div>
  `
})
export class LoadingSkeletonComponent {
  @Input() count: number = 3;
}
