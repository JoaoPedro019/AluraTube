import { Routes } from '@angular/router';
import { CallRoomComponent } from './call-room/call-room.component';

export const VIDEO_CALL_ROUTES: Routes = [
  { path: ':id', component: CallRoomComponent }
];
