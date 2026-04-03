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
        loadComponent: () => import('./features/dashboard/dashboard-overview.component').then(m => m.DashboardOverviewComponent)
      },
      {
        path: 'interviews',
        loadComponent: () => import('./features/interview-schedule/schedule-list.component').then(m => m.ScheduleListComponent)
      },
      {
        path: 'interviews/new',
        loadComponent: () => import('./features/interview-schedule/schedule-list.component').then(m => m.ScheduleListComponent) // Mocking form with list for now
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
        path: 'feedback/new',
        loadComponent: () => import('./features/feedback/feedback-form.component').then(m => m.FeedbackFormComponent)
      },
      {
        path: 'users',
        loadComponent: () => import('./features/dashboard/dashboard-overview.component').then(m => m.DashboardOverviewComponent) // Mocking for now
      }
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
