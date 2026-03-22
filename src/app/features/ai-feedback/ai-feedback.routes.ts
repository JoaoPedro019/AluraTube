import { Routes } from '@angular/router';
import { FeedbackViewerComponent } from './feedback-viewer/feedback-viewer';

export const AI_FEEDBACK_ROUTES: Routes = [
  { path: ':id', component: FeedbackViewerComponent }
];
