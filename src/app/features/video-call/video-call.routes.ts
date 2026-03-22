import { Routes } from '@angular/router';
import { CallRoomComponent } from './call-room/call-room';

export const VIDEO_CALL_ROUTES: Routes = [
  { path: 'room/:id', component: CallRoomComponent }
];
