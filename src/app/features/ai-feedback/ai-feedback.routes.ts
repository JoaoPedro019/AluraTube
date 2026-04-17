import { Routes } from '@angular/router';
import { FeedbackViewerComponent } from './feedback-viewer/feedback-viewer.component';

export const AI_FEEDBACK_ROUTES: Routes = [
  { path: ':id', component: FeedbackViewerComponent }
];
