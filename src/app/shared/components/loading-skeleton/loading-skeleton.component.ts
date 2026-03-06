import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="skeleton-container p-4 border-round surface-card mb-4" [style.height]="height">
      <div class="skeleton-item mb-4 w-full h-2rem bg-200 border-round animate-pulse"></div>
      <div class="skeleton-item mb-4 w-9 h-1rem bg-100 border-round animate-pulse"></div>
      <div class="skeleton-item mb-4 w-7 h-1rem bg-100 border-round animate-pulse"></div>
      <div class="skeleton-item w-5 h-1rem bg-50 border-round animate-pulse"></div>
    </div>
  `,
  styles: [`
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .animate-pulse { animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
  `]
})
export class LoadingSkeletonComponent {
  @Input() height: string = '200px';
}
