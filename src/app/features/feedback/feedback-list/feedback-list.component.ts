import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { FeedbackFormComponent } from '../feedback-form/feedback-form.component';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, FeedbackCardComponent, ButtonModule, DialogModule, FeedbackFormComponent],
  template: `
    <div class="flex flex-column gap-3">
      <div class="flex justify-content-between align-items-center mb-2">
        <h2 class="m-0">Feedbacks Recebidos</h2>
        <p-button label="Novo Feedback" icon="pi pi-plus" (onClick)="showForm = true"></p-button>
      </div>

      <div class="grid">
        <div *ngFor="let fb of feedbacks" class="col-12 md:col-6 lg:col-4">
          <app-feedback-card [feedback]="fb"></app-feedback-card>
        </div>
      </div>

      <p-dialog [(visible)]="showForm" header="Criar Novo Feedback" [modal]="true" [style]="{width: '50vw'}">
        <app-feedback-form (submitted)="onSubmitted()"></app-feedback-form>
      </p-dialog>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];
  showForm = false;

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }

  onSubmitted() {
    this.showForm = false;
    this.ngOnInit();
  }
}
