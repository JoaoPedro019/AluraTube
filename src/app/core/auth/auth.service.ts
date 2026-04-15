import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User = {
    id: 'u1',
    name: 'Usuário Teste',
    email: 'teste@ciee.org.br',
    role: 'ADMIN'
  };

  getCurrentUser(): Observable<User> {
    return of(this.currentUser);
  }

  isLoggedIn(): boolean {
    return true;
  }
}
