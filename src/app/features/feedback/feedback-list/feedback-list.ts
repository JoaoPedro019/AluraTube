import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FeedbackService } from '../../../core/services/feedback.service';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card/feedback-card';
import { Observable } from 'rxjs';
import { Feedback } from '../../../core/models/feedback.model';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, ButtonModule, FeedbackCardComponent, RouterLink],
  template: `
    <div class="p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h1 class="text-3xl font-bold m-0">Feedbacks Contínuos</h1>
        <p-button label="Novo Feedback" icon="pi pi-plus" [routerLink]="['new']" />
      </div>
      <div class="grid">
        <div *ngFor="let feedback of (feedbacks$ | async) || []" class="col-12 md:col-6 lg:col-4 p-3">
          <app-feedback-card [feedback]="feedback" />
        </div>
      </div>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks$!: Observable<Feedback[]>;

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbacks$ = this.feedbackService.getFeedbacks();
  }
}
