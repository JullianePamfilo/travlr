// src/app/ui/toast.component.ts
// I render a little pill at the bottom-right whenever ToastService.visible is true.

import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="svc.visible()"
      (click)="svc.hide()"
      [ngStyle]="boxStyle()"
      style="position: fixed; right: 16px; bottom: 16px; z-index: 9999; cursor: pointer;
             padding: 12px 14px; border-radius: 999px; box-shadow: 0 6px 20px rgba(0,0,0,.15);
             color: #fff; font-weight: 700; user-select: none;">
      {{ svc.message() }}
    </div>
  `
})
export class ToastComponent {
  // I pick the background color based on the toast kind.
  boxStyle = computed(() => ({
    background: this.svc.kind() === 'error' ? '#b00020' : '#2b7a78'
  }));

  constructor(public svc: ToastService) {}
}
