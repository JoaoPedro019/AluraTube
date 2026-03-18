import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { DataViewModule } from 'primeng/dataview';
import { FeedbackCardComponent } from '../../../shared/components/feedback-card/feedback-card.component';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, DataViewModule, FeedbackCardComponent],
  template: `
    <div class="card">
      <h2>Histórico de Feedbacks</h2>
      <p-dataview [value]="feedbacks" [paginator]="true" [rows]="5">
        <ng-template pTemplate="list" let-feedbacks>
          <div class="grid grid-nogutter">
            <div class="col-12 p-2" *ngFor="let f of feedbacks">
              <app-feedback-card [feedback]="f"></app-feedback-card>
            </div>
          </div>
        </ng-template>
      </p-dataview>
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
