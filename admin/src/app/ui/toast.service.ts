// src/app/ui/toast.service.ts
// I keep this tiny service to show success/error toasts from anywhere in the app.

import { Injectable, signal } from '@angular/core';

type ToastKind = 'success' | 'error' | null;

@Injectable({ providedIn: 'root' })
export class ToastService {
  // I store what's currently visible in a signal so Angular updates the UI reactively.
  message = signal<string>('');
  kind = signal<ToastKind>(null);
  visible = signal<boolean>(false);

  // I show a toast for a short time, then hide it.
  private show(msg: string, kind: ToastKind, ms = 2500) {
    this.message.set(msg);
    this.kind.set(kind);
    this.visible.set(true);
    // setTimeout is fine on SSR; it just runs on the server render as a no-op for our purposes.
    setTimeout(() => this.hide(), ms);
  }

  success(msg: string, ms = 2500) { this.show(msg, 'success', ms); }
  error(msg: string, ms = 3000) { this.show(msg, 'error', ms); }
  hide() { this.visible.set(false); }
}
