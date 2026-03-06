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
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: 'feedback/list',
        loadComponent: () => import('./features/feedback/feedback-list/feedback-list.component').then(m => m.FeedbackListComponent)
      },
      {
        path: 'feedback/form',
        loadComponent: () => import('./features/feedback/feedback-form/feedback-form.component').then(m => m.FeedbackFormComponent)
      },
      {
        path: 'feedback/detail/:id',
        loadComponent: () => import('./features/feedback/feedback-detail/feedback-detail.component').then(m => m.FeedbackDetailComponent)
      },
      {
        path: 'interview/schedule',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list.component').then(m => m.ScheduleListComponent)
      },
      {
        path: 'ai-feedback/viewer/:id',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer.component').then(m => m.AIFeedbackViewerComponent)
      }
    ]
  },
  {
    path: 'video-call/room/:id',
    loadComponent: () => import('./features/video-call/call-room/call-room.component').then(m => m.CallRoomComponent)
  }
];
