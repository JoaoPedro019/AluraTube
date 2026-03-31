import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card/feedback-card.component';
import { ButtonModule } from 'primeng/button';
import { DataViewModule } from 'primeng/dataview';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, FeedbackCardComponent, ButtonModule, DataViewModule],
  template: `
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-800 m-0">Feedbacks Recebidos</h2>
          <p class="text-secondary m-0">Acompanhe e analise os feedbacks enviados entre estudantes e empresas</p>
        </div>
        <p-button label="Novo Feedback" icon="pi pi-plus" severity="primary"></p-button>
      </div>

      <div class="grid">
        <div *ngFor="let f of feedbacks" class="col-12 md:col-6 lg:col-4">
          <app-feedback-card [feedback]="f"></app-feedback-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit(): void {
    this.feedbackService.getFeedbacks().subscribe(data => {
      this.feedbacks = data;
    });
  }
}
