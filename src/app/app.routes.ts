import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/overview/overview.component').then(m => m.OverviewComponent)
      },
      {
        path: 'feedbacks',
        children: [
          {
            path: '',
            loadComponent: () => import('./features/feedback/feedback-list/feedback-list.component').then(m => m.FeedbackListComponent)
          },
          {
            path: 'new',
            loadComponent: () => import('./features/feedback/feedback-form/feedback-form.component').then(m => m.FeedbackFormComponent)
          },
          {
            path: ':id',
            loadComponent: () => import('./features/feedback/feedback-detail/feedback-detail.component').then(m => m.FeedbackDetailComponent)
          }
        ]
      },
      {
        path: 'interviews',
        children: [
          {
            path: '',
            loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list.component').then(m => m.ScheduleListComponent)
          },
          {
            path: 'new',
            loadComponent: () => import('./features/interview-schedule/schedule-form/schedule-form.component').then(m => m.ScheduleFormComponent)
          }
        ]
      },
      {
        path: 'video-call/:id',
        loadComponent: () => import('./features/video-call/call-room/call-room.component').then(m => m.CallRoomComponent)
      },
      {
        path: 'ai-feedback/:id',
        children: [
          {
            path: '',
            loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer.component').then(m => m.FeedbackViewerComponent)
          },
          {
            path: 'transcription',
            loadComponent: () => import('./features/ai-feedback/feedback-viewer/transcription-viewer.component').then(m => m.TranscriptionViewerComponent)
          }
        ]
      }
    ]
  }
];
