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
        path: 'video-call/room/:id',
        loadComponent: () => import('./features/video-call/call-room/call-room.component').then(m => m.CallRoomComponent)
      },
      {
        path: 'recordings',
        loadComponent: () => import('./features/recording/recording-list/recording-list.component').then(m => m.RecordingListComponent)
      },
      {
        path: 'ai-feedback',
        loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer.component').then(m => m.FeedbackViewerComponent)
      },
      {
        path: 'feedbacks',
        loadComponent: () => import('./features/feedback/feedback-list/feedback-list.component').then(m => m.FeedbackListComponent)
      },
      {
        path: 'sentiment',
        loadComponent: () => import('./features/sentiment/sentiment-analyzer/sentiment-analyzer.component').then(m => m.SentimentAnalyzerComponent)
      }
    ]
  }
];
