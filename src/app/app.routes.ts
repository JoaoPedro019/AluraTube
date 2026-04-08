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
        path: 'interviews',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list.component').then(m => m.ScheduleListComponent)
      },
      {
        path: 'interviews/:id/feedback',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer.component').then(m => m.FeedbackViewerComponent)
      },
      {
        path: 'feedback/new',
        loadComponent: () => import('./features/feedback/feedback-form/feedback-form.component').then(m => m.FeedbackFormComponent)
      }
    ]
  }
];
