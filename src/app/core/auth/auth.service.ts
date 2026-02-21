import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>({
    id: '1',
    name: 'Admin User',
    email: 'admin@ciee.org.br',
    role: 'ADMIN'
  });

  public currentUser$ = this.currentUserSubject.asObservable();

  login(email: string, password: string): Observable<boolean> {
    return of(true);
  }

  logout() {
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }
}
