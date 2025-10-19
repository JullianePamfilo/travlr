// src/app/trips/trips-list.component.ts
// I show the list, filter it, and let myself delete trips with a quick confirm + toast.

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripsService, Trip } from './trips.service';
import { ToastService } from '../ui/toast.service';

@Component({
  selector: 'app-trips-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './trips-list.component.html',
  styles: [`
    .grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(280px,1fr)); gap:16px; }
    .card { background:#fff; border-radius:12px; padding:16px; box-shadow:0 4px 10px rgba(0,0,0,0.1); display:flex; flex-direction:column; }
    .title { font-size:18px; font-weight:700; color:#0f6a60; margin:0 0 8px 0; }
    .muted { color:#666; font-size:12px; }
    .bar { display:flex; gap:8px; align-items:center; margin:0 0 16px 0; flex-wrap: wrap; }
    .chip { padding:6px 10px; border-radius:999px; border:1px solid #2b7a78; color:#2b7a78; background:#e9f5f4; cursor:pointer; }
    .chip.active { background:#2b7a78; color:#fff; }
    .actions { margin-top:12px; display:flex; gap:8px; }
    .btn { padding:8px 12px; border-radius:8px; text-decoration:none; font-weight:700; border:0; cursor:pointer; }
    .primary { background:#2b7a78; color:#fff; }
    .ghost { background:#eef2f7; color:#0f6a60; }
    .danger { background:#b00020; color:#fff; }
  `]
})
export class TripsListComponent implements OnInit {
  trips: Trip[] = [];
  loading = false;
  categories = ['All', 'Beaches', 'Mountains', 'Cities', 'Misc'];
  selected = 'All';

  constructor(private tripsSvc: TripsService, private toast: ToastService) {}

  ngOnInit(): void { this.fetch(); }

  pick(cat: string) { this.selected = cat; this.fetch(); }

  fetch() {
    this.loading = true;
    const cat = this.selected === 'All' ? undefined : this.selected;
    this.tripsSvc.list(cat).subscribe({
      next: data => { this.trips = data; this.loading = false; },
      error: _ => { this.trips = []; this.loading = false; }
    });
  }

  delete(t: Trip) {
    if (!t.code) return;
    const ok = window.confirm(`Delete "${t.name}" (${t.code})? This cannot be undone.`);
    if (!ok) return;
    this.tripsSvc.remove(t.code).subscribe({
      next: _ => { this.toast.success('Trip deleted'); this.fetch(); },
      error: _ => this.toast.error('Failed to delete trip.')
    });
  }
}
