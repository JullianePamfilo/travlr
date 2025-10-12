import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip';
import { TripCardComponent } from '../trip-card/trip-card.component';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule, RouterLink, TripCardComponent],
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.css']
})
export class TripListComponent implements OnInit {
  trips: Trip[] = [];
  loading = true;
  error: string | null = null;

  constructor(private tripSvc: TripService) {}

  ngOnInit(): void {
    this.tripSvc.list().subscribe({
      next: (data) => { this.trips = data; this.loading = false; },
      error: (err) => { this.error = 'Failed to load trips.'; this.loading = false; console.error(err); }
    });
  }

  onDeleted(id: string) {
    this.trips = this.trips.filter(t => t._id !== id);
  }
}
