import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'interviews', pathMatch: 'full' },
      {
        path: 'interviews',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list.component').then(m => m.ScheduleListComponent)
      },
      {
        path: 'interviews/new',
        loadComponent: () => import('./features/interview-schedule/schedule-form/schedule-form.component').then(m => m.ScheduleFormComponent)
      },
      {
        path: 'recordings',
        loadComponent: () => import('./features/recording/recording-list/recording-list.component').then(m => m.RecordingListComponent)
      },
      {
        path: 'ai-feedback/:id',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer.component').then(m => m.FeedbackViewerComponent)
      },
      {
        path: 'feedback',
        loadComponent: () => import('./features/feedback/feedback-list/feedback-list.component').then(m => m.FeedbackListComponent)
      },
      {
        path: 'feedback/new',
        loadComponent: () => import('./features/feedback/feedback-form/feedback-form.component').then(m => m.FeedbackFormComponent)
      },
      {
        path: 'feedback/:id',
        loadComponent: () => import('./features/feedback/feedback-detail/feedback-detail.component').then(m => m.FeedbackDetailComponent)
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/overview/dashboard-overview.component').then(m => m.DashboardOverviewComponent)
      }
    ]
  },
  {
    path: 'video-call/:id',
    loadComponent: () => import('./features/video-call/call-room/call-room.component').then(m => m.CallRoomComponent)
  }
];
