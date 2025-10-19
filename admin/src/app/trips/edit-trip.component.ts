// src/app/trips/edit-trip.component.ts
// I edit a trip by code and toast on success/error.

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TripsService, Trip } from './trips.service';
import { ToastService } from '../ui/toast.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './edit-trip.component.html',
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
    .muted { color:#666; }
  `]
})
export class EditTripComponent implements OnInit {
  code = '';
  model: Trip | null = null;
  saving = false;
  error = '';
  categories = ['Beaches', 'Mountains', 'Cities', 'Misc'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private trips: TripsService,
    private toast: ToastService 
  ) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code') || '';
    this.trips.list().subscribe({
      next: all => {
        const found = all.find(t => t.code === this.code);
        if (!found) { this.error = 'Trip not found.'; return; }
        this.model = { ...found };
      },
      error: _ => this.error = 'Failed to load trips.'
    });
  }

  submit() {
    if (!this.model) return;
    this.error = '';
    this.saving = true;

    const patch = {
      name: this.model.name?.trim(),
      length: this.model.length,
      price: this.model.price,
      description: this.model.description?.trim(),
      category: this.model.category
    };

    this.trips.update(this.code, patch).subscribe({
      next: _ => {
        this.saving = false;
        this.toast.success('Trip updated'); 
        this.router.navigateByUrl('/trips');
      },
      error: err => {
        this.saving = false;
        const msg = err?.error?.message || 'Failed to update trip.';
        this.toast.error(msg); 
        this.error = msg;
      }
    });
  }
}
