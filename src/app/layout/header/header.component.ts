import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-4rem px-4 flex align-items-center justify-content-between surface-overlay border-bottom-1 surface-border fixed top-0 left-0 right-0 z-5">
      <div class="flex align-items-center">
        <span class="text-2xl font-bold text-primary">CIEE Platform</span>
        <span class="ml-2 px-2 py-1 bg-primary-100 text-primary-700 border-round text-xs font-bold">IA POWERED</span>
      </div>
      <div class="flex align-items-center">
        <div class="mr-3 text-right">
          <div class="font-medium">João Pedro</div>
          <div class="text-xs text-500">Dev Front-End</div>
        </div>
        <div class="w-3rem h-3rem border-circle bg-primary flex align-items-center justify-content-center text-white">
          JP
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {}
