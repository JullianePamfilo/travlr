// src/app/auth/auth.guard.ts
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const has = auth.isAuthenticated(); // already SSR-safe
  if (has) return true;

  router.navigateByUrl('/login');
  return false;
};
