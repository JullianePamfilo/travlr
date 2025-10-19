// src/app/trips/add-trip.component.ts
// I use this screen to create a new trip, and show a success toast when it saves.

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TripsService, Trip } from './trips.service';
import { ToastService } from '../ui/toast.service';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-trip.component.html',
  styles: [`
    .panel { max-width: 560px; margin: 24px auto; background:#fff; padding:20px; border-radius:12px; box-shadow:0 4px 12px rgba(0,0,0,.08); }
    .row { display:flex; gap:12px; }
    .field { flex:1; display:flex; flex-direction:column; margin-bottom:12px; }
    label { font-weight:600; margin-bottom:6px; }
    input, textarea, select { padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font-size:14px; }
    textarea { min-height: 110px; resize: vertical; }
    .actions { display:flex; gap:12px; justify-content:flex-end; margin-top:8px; }
    .btn { padding:10px 14px; border:0; border-radius:8px; cursor:pointer; }
    .primary { background:#2b7a78; color:#fff; font-weight:700; }
    .ghost { background:#eef2f7; }
    .error { color:#b00020; margin-bottom:8px; }
  `]
})
export class AddTripComponent {
  // I keep form state here
  model: Trip = { code: '', name: '', length: 1, price: 0, description: '', category: 'Beaches' };
  saving = false;
  error = '';
  categories = ['Beaches', 'Mountains', 'Cities', 'Misc'];

  constructor(
    private trips: TripsService,
    private router: Router,
    private toast: ToastService // 👈 I inject my toast service
  ) {}

  submit() {
    this.error = '';
    this.saving = true;

    // I do a quick required-fields check before calling the API
    if (!this.model.code?.trim() || !this.model.name?.trim() || !this.model.description?.trim()) {
      this.error = 'Please fill out all required fields.';
      this.saving = false;
      return;
    }

    const payload: Trip = {
      ...this.model,
      code: this.model.code.trim(),
      name: this.model.name.trim(),
      description: this.model.description.trim()
    };

    this.trips.create(payload).subscribe({
      next: _ => {
        this.saving = false;
        this.toast.success('Trip added'); 
        this.router.navigateByUrl('/trips');
      },
      error: err => {
        this.saving = false;
        const msg = err?.error?.message || 'Failed to create trip.';
        this.toast.error(msg); 
        this.error = msg;
      }
    });
  }
}
