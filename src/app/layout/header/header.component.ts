import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-4rem border-bottom-1 border-300 flex align-items-center px-4 bg-white sticky top-0 z-5">
      <div class="flex align-items-center gap-2">
        <i class="pi pi-bolt text-primary text-2xl"></i>
        <h2 class="m-0 text-xl font-bold">Feedback AI Platform</h2>
      </div>
      <div class="ml-auto flex align-items-center gap-3">
        <span class="text-sm font-medium">João Recrutador</span>
        <div class="w-2rem h-2rem border-circle bg-primary flex align-items-center justify-content-center text-white font-bold">JR</div>
      </div>
    </header>
  `
})
export class HeaderComponent {}
