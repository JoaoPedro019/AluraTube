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
        loadChildren: () => import('./features/dashboard/dashboard.routes').then(m => m.DASHBOARD_ROUTES)
      },
      {
        path: 'interviews',
        loadChildren: () => import('./features/interview-schedule/schedule.routes').then(m => m.INTERVIEW_ROUTES)
      },
      {
        path: 'feedback',
        loadChildren: () => import('./features/feedback/feedback.routes').then(m => m.FEEDBACK_ROUTES)
      },
      {
        path: 'ai-feedback',
        loadChildren: () => import('./features/ai-feedback/ai-feedback.routes').then(m => m.AI_FEEDBACK_ROUTES)
      },
      {
        path: 'recordings',
        loadChildren: () => import('./features/recording/recording.routes').then(m => m.RECORDING_ROUTES)
      }
    ]
  },
  {
    path: 'video-call',
    loadChildren: () => import('./features/video-call/video-call.routes').then(m => m.VIDEO_CALL_ROUTES)
  },
  { path: '**', redirectTo: 'dashboard' }
];
