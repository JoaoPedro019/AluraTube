import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card/feedback-card';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, FeedbackCardComponent],
  template: `
    <div class="feedback-list">
      <h2>Feedbacks Recebidos</h2>
      <div *ngFor="let f of feedbacks">
        <app-feedback-card [feedback]="f"></app-feedback-card>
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
