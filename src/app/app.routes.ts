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
        loadComponent: () => import('./features/dashboard/overview/overview.component').then(m => m.DashboardOverviewComponent)
      },
      {
        path: 'interviews',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list.component').then(m => m.ScheduleListComponent)
      },
      {
        path: 'feedbacks',
        loadComponent: () => import('./features/feedback/feedback-form/feedback-form.component').then(m => m.FeedbackFormComponent)
      },
      {
        path: 'sentiment',
        loadComponent: () => import('./features/sentiment/sentiment-analyzer/sentiment-analyzer.component').then(m => m.SentimentAnalyzerComponent)
      },
      {
        path: 'video-call/:id',
        loadComponent: () => import('./features/video-call/call-room/call-room.component').then(m => m.CallRoomComponent)
      },
      {
        path: 'ai-feedback/:id',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer.component').then(m => m.FeedbackViewerComponent)
      }
    ]
  }
];
