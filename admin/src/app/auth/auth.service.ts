// src/app/auth/auth.service.ts
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

interface LoginResponse {
  token: string;
  role: 'admin' | 'user';
}

// Safe storage helpers (work in SSR and browser)
const hasStorage = () => typeof localStorage !== 'undefined';
const getItem = (k: string) => (hasStorage() ? localStorage.getItem(k) : null);
const setItem = (k: string, v: string) => { if (hasStorage()) localStorage.setItem(k, v); };
const removeItem = (k: string) => { if (hasStorage()) localStorage.removeItem(k); };

@Injectable({ providedIn: 'root' })
export class AuthService {
  authed = signal<boolean>(!!getItem('jwt'));

  constructor(private http: HttpClient) {}

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/auth/login', { email, password }).pipe(
      tap(res => {
        setItem('jwt', res.token);
        this.authed.set(true);
      })
    );
  }

  logout() {
    removeItem('jwt');
    this.authed.set(false);
  }

  isAuthenticated(): boolean {
    return !!getItem('jwt');
  }

  getToken(): string | null {
    return getItem('jwt');
  }
}
