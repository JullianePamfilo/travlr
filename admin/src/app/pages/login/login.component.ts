import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  error = '';
  form = this.fb.group({
    email: ['admin@travlr.test', [Validators.required, Validators.email]],
    password: ['Admin123!', [Validators.required]]
  });

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {}

  submit() {
    const { email, password } = this.form.value;
    if (!email || !password) return;
    this.auth.login(email, password).subscribe({
      next: () => this.router.navigate(['/trips']),
      error: e => this.error = e?.error?.message || 'Login failed'
    });
  }
}
