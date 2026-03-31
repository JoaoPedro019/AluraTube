import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'interviews',
        children: [
          {
            path: 'schedule',
            loadComponent: () => import('./features/interview-schedule/schedule-list/schedule-list.component').then(m => m.ScheduleListComponent)
          },
          {
            path: 'call/:id',
            loadComponent: () => import('./features/video-call/call-room/call-room.component').then(m => m.CallRoomComponent)
          },
          {
            path: 'feedback',
            loadComponent: () => import('./features/ai-feedback/feedback-viewer/feedback-viewer.component').then(m => m.FeedbackViewerComponent)
          }
        ]
      },
      {
        path: 'feedback',
        children: [
          {
            path: 'list',
            loadComponent: () => import('./features/feedback/feedback-list/feedback-list.component').then(m => m.FeedbackListComponent)
          },
          {
            path: 'writing-assistant',
            loadComponent: () => import('./features/writing-assistant/assistant-panel/assistant-panel.component').then(m => m.AssistantPanelComponent)
          }
        ]
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/overview/overview.component').then(m => m.OverviewComponent)
      }
    ]
  }
];
