import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/overview/overview').then(m => m.DashboardOverviewComponent)
      },
      {
        path: 'interview/schedule',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list').then(m => m.ScheduleListComponent)
      },
      {
        path: 'video-call/room/:id',
        loadComponent: () => import('./features/video-call/call-room/call-room').then(m => m.CallRoomComponent)
      },
      {
        path: 'ai-feedback/:id',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer').then(m => m.FeedbackViewerComponent)
      },
      {
        path: 'feedback',
        loadComponent: () => import('./features/feedback/feedback-form/feedback-form').then(m => m.FeedbackFormComponent)
      },
      {
        path: 'recording',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list').then(m => m.ScheduleListComponent)
      }
    ]
  }
];
