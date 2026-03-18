import { Routes } from '@angular/router';
import { ScheduleListComponent } from './features/interview-schedule/schedule-list/schedule-list.component';
import { CallRoomComponent } from './features/video-call/call-room/call-room.component';
import { FeedbackListComponent } from './features/feedback/feedback-list/feedback-list.component';
import { FeedbackFormComponent } from './features/feedback/feedback-form/feedback-form.component';
import { OverviewComponent } from './features/dashboard/overview/overview.component';

export const routes: Routes = [
  { path: '', redirectTo: 'interviews', pathMatch: 'full' },
  { path: 'interviews', component: ScheduleListComponent },
  { path: 'video-call/room/:id', component: CallRoomComponent },
  { path: 'feedbacks', component: FeedbackListComponent },
  { path: 'feedbacks/new', component: FeedbackFormComponent },
  { path: 'dashboard', component: OverviewComponent },
  { path: '**', redirectTo: 'interviews' }
];
