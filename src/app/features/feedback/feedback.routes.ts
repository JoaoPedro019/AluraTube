import { Routes } from '@angular/router';
import { FeedbackListComponent } from './feedback-list/feedback-list.component';
import { FeedbackFormComponent } from './feedback-form/feedback-form.component';

export const FEEDBACK_ROUTES: Routes = [
  { path: '', component: FeedbackListComponent },
  { path: 'new', component: FeedbackFormComponent },
  { path: 'detail/:id', component: FeedbackListComponent } // Mocked detail
];
