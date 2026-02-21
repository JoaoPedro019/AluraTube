import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell';
import { authGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/overview/overview').then(m => m.DashboardOverviewComponent)
      },
      {
        path: 'interviews',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list').then(m => m.ScheduleListComponent)
      },
      {
        path: 'interviews/new',
        loadComponent: () => import('./features/interview-schedule/schedule-form/schedule-form').then(m => m.ScheduleFormComponent)
      },
      {
        path: 'video-call/:id',
        loadComponent: () => import('./features/video-call/call-room/call-room').then(m => m.CallRoomComponent)
      },
      {
        path: 'ai-feedback/:id',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer').then(m => m.FeedbackViewerComponent)
      },
      {
        path: 'feedbacks',
        loadComponent: () => import('./features/feedback/feedback-list/feedback-list').then(m => m.FeedbackListComponent)
      },
      {
        path: 'feedbacks/new',
        loadComponent: () => import('./features/feedback/feedback-form/feedback-form').then(m => m.FeedbackFormComponent)
      },
      {
        path: 'recordings',
        loadComponent: () => import('./features/recording/recording-list/recording-list').then(m => m.RecordingListComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
