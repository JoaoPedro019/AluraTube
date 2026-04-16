import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card/feedback-card.component';
import { ButtonModule } from 'primeng/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, FeedbackCardComponent, ButtonModule, RouterModule],
  template: `
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Meus Feedbacks</h2>
        <a routerLink="new" class="p-button p-button-primary text-decoration-none">
          <i class="pi pi-plus mr-2"></i> Novo Feedback
        </a>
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

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }
}
