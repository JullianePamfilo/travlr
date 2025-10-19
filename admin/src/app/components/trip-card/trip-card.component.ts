import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Trip } from '../../models/trip';
import { TripService } from '../../services/trip.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.component.html',
  styleUrls: ['./trip-card.component.css']
})
export class TripCardComponent {
  @Input() trip!: Trip;
  @Output() deleted = new EventEmitter<string>();
  busy = false;
  error: string | null = null;

  constructor(private tripSvc: TripService, private router: Router) {}

  edit() {
    if (!this.trip._id) return;
    this.router.navigate(['/trips', this.trip._id, 'edit']);
  }

  remove() {
    if (!this.trip._id) return;
    if (!confirm(`Delete ${this.trip.name}?`)) return;
    this.busy = true;
    this.tripSvc.remove(this.trip._id).subscribe({
      next: () => this.deleted.emit(this.trip._id!),
      error: err => { this.error = 'Delete failed.'; this.busy = false; console.error(err); }
    });
  }
}
