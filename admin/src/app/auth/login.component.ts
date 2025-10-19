// src/app/auth/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styles: [`
    .panel { max-width: 420px; margin: 24px auto; background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,.08); }
    .row { display:flex; flex-direction:column; gap:6px; margin-bottom:12px; }
    label { font-weight:600; }
    input { padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:14px; }
    button { padding:10px 14px; border:0; border-radius:8px; background:#2b7a78; color:#fff; font-weight:700; cursor:pointer; }
    .muted { color:#666; font-size:12px; }
    .error { color:#b00020; margin-bottom:8px; }
    .top { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;}
  `]
})
export class LoginComponent {
  email = 'admin@travlr.test';       // convenience defaults
  password = 'Admin123!';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error = '';
    this.loading = true;
    this.auth.login(this.email, this.password).subscribe({
      next: _ => { this.loading = false; this.router.navigateByUrl('/trips'); },
      error: err => {
        this.loading = false;
        this.error = err?.error?.message || 'Login failed';
      }
    });
  }

  logout() {
    this.auth.logout();
  }

  get isAuthed() { return this.auth.authed(); }
}
