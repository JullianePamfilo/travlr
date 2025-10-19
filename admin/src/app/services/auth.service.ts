import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';

interface LoginResp { token: string; user: { email: string; role: string }; }

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'travlr_token';
  private _isLoggedIn$ = new BehaviorSubject<boolean>(false);
  isLoggedIn$ = this._isLoggedIn$.asObservable();

  constructor(private http: HttpClient) {
    // only read localStorage if we are in a browser
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const token = localStorage.getItem(this.tokenKey);
      this._isLoggedIn$.next(!!token);
    }
  }

  login(email: string, password: string) {
    return this.http.post<LoginResp>('/api/auth/login', { email, password }).pipe(
      tap((resp) => {
        if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
          localStorage.setItem(this.tokenKey, resp.token);
        }
        this._isLoggedIn$.next(true);
      })
    );
  }

  logout() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.tokenKey);
    }
    this._isLoggedIn$.next(false);
  }

  get token(): string | null {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') return null;
    return localStorage.getItem(this.tokenKey);
  }
}
