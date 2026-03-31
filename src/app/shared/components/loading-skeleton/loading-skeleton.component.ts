import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule, SkeletonModule],
  template: `
    <div class="flex flex-column gap-3 p-4 bg-white border-round border-1 border-gray-200">
      <div class="flex align-items-center gap-3">
        <p-skeleton shape="circle" size="4rem"></p-skeleton>
        <div class="flex flex-column gap-2 flex-1">
          <p-skeleton width="60%" height="1.5rem"></p-skeleton>
          <p-skeleton width="40%" height="1rem"></p-skeleton>
        </div>
      </div>
      <p-skeleton width="100%" height="4rem"></p-skeleton>
      <div class="flex justify-content-end gap-2">
        <p-skeleton width="4rem" height="1.5rem"></p-skeleton>
        <p-skeleton width="4rem" height="1.5rem"></p-skeleton>
      </div>
    </div>
  `
})
export class LoadingSkeletonComponent {
  @Input() count: number = 1;
}
