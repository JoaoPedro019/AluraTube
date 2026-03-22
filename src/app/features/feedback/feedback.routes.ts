import { Routes } from '@angular/router';
import { FeedbackListComponent } from './feedback-list/feedback-list';
import { FeedbackFormComponent } from './feedback-form/feedback-form';

export const FEEDBACK_ROUTES: Routes = [
  { path: '', component: FeedbackListComponent },
  { path: 'new', component: FeedbackFormComponent },
  { path: 'detail/:id', component: FeedbackFormComponent } // Simplified: reusing form for now
];
