import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip';
import { TripCardComponent } from '../trip-card/trip-card.component';
import { AuthService } from '../../services/auth.service'; // added import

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

  // I inject both the TripService for data and AuthService for login state
  constructor(private tripSvc: TripService, public auth: AuthService) {}

  ngOnInit(): void {
    // I load the list of trips from the backend
    this.tripSvc.list().subscribe({
      next: (data) => {
        this.trips = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load trips.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  // I remove a deleted trip from the local array
  onDeleted(id: string) {
    this.trips = this.trips.filter(t => t._id !== id);
  }
}
