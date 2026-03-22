import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card/feedback-card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FeedbackCardComponent, ButtonModule, InputTextModule],
  template: `
    <div class="card">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2>Feedback Contínuo</h2>
        <button pButton label="Novo Feedback" icon="pi pi-plus" [routerLink]="['/feedbacks/new']"></button>
      </div>

      <div class="search-bar mb-4">
        <span class="p-input-icon-left w-full">
          <i class="pi pi-search"></i>
          <input type="text" pInputText placeholder="Filtrar feedbacks..." class="w-full" />
        </span>
      </div>

      <div class="feedback-grid">
        <app-feedback-card *ngFor="let fb of feedbacks" [feedback]="fb" [routerLink]="['/feedbacks/detail', fb.id]"></app-feedback-card>
      </div>

      <div class="flex justify-content-center mt-4" *ngIf="feedbacks.length === 0">
          <p class="text-secondary">Nenhum feedback encontrado.</p>
      </div>
    </div>
  `,
  styles: [`
    .feedback-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
      gap: 1.5rem;
    }
    @media (max-width: 600px) {
        .feedback-grid {
            grid-template-columns: 1fr;
        }
    }
  `]
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }
}
