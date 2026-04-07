import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'interviews',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list').then(m => m.ScheduleListComponent)
      },
      {
        path: 'new',
        loadComponent: () => import('./features/interview-schedule/schedule-form/schedule-form').then(m => m.ScheduleFormComponent)
      }
    ]
  },
  {
    path: 'video-call/:id',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/video-call/waiting-room/waiting-room').then(m => m.WaitingRoomComponent)
      },
      {
        path: 'room',
        loadComponent: () => import('./features/video-call/call-room/call-room').then(m => m.CallRoomComponent)
      }
    ]
  },
  {
    path: 'ai-feedback/:id',
    loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer').then(m => m.FeedbackViewerComponent)
  },
  {
    path: 'feedbacks',
    children: [
      {
        path: '',
        loadComponent: () => import('./features/feedback/feedback-list/feedback-list').then(m => m.FeedbackListComponent)
      },
      {
        path: 'new',
        loadComponent: () => import('./features/feedback/feedback-form/feedback-form').then(m => m.FeedbackFormComponent)
      }
    ]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/overview/dashboard-overview').then(m => m.DashboardOverviewComponent)
  },
  {
    path: 'recordings',
    redirectTo: 'interviews'
  },
  {
    path: 'sentiment',
    redirectTo: 'dashboard'
  }
];
