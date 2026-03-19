import { Routes } from '@angular/router';
import { ScheduleListComponent } from './features/interview-schedule/schedule-list/schedule-list.component';
import { CallRoomComponent } from './features/video-call/call-room/call-room.component';
import { FeedbackViewerComponent } from './features/ai-feedback/feedback-viewer/feedback-viewer.component';
import { FeedbackListComponent } from './features/feedback/feedback-list/feedback-list.component';
import { FeedbackFormComponent } from './features/feedback/feedback-form/feedback-form.component';
import { DashboardOverviewComponent } from './features/dashboard/overview/dashboard-overview.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardOverviewComponent },
  { path: 'interviews', component: ScheduleListComponent },
  { path: 'video-call/:id', component: CallRoomComponent },
  { path: 'ai-feedback/:id', component: FeedbackViewerComponent },
  { path: 'feedbacks', component: FeedbackListComponent },
  { path: 'feedbacks/new', component: FeedbackFormComponent },
  { path: '**', redirectTo: 'dashboard' }
];
