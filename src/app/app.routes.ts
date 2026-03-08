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
        loadComponent: () => import('./features/dashboard/overview.component').then(m => m.OverviewComponent)
      },
      {
        path: 'interviews',
        loadComponent: () => import('./features/interview-schedule/schedule-list.component').then(m => m.ScheduleListComponent)
      },
      {
        path: 'video-call/:id',
        loadComponent: () => import('./features/video-call/call-room.component').then(m => m.CallRoomComponent)
      },
      {
        path: 'ai-feedback/:id',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer.component').then(m => m.FeedbackViewerComponent)
      },
      {
        path: 'feedback',
        loadComponent: () => import('./features/feedback/feedback-list.component').then(m => m.FeedbackListComponent)
      },
      {
        path: 'recordings',
        loadComponent: () => import('./features/interview-schedule/schedule-list.component').then(m => m.ScheduleListComponent) // Reuse list for demo
      },
      {
        path: 'sentiment',
        loadComponent: () => import('./features/dashboard/overview.component').then(m => m.OverviewComponent) // Reuse dashboard for demo
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
