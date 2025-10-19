// src/app/trips/trips.service.ts
// I keep all Trip-related HTTP calls here so my components stay clean.

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Trip {
  _id?: string;
  code: string;
  name: string;
  length: number;
  price: number;
  description: string;
  category?: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class TripsService {
  private base = '/api/trips'; // proxied to http://localhost:3000

  constructor(private http: HttpClient) {}

  // list trips, optionally filtered by category
  list(category?: string): Observable<Trip[]> {
    const url = category ? `${this.base}?category=${encodeURIComponent(category)}` : this.base;
    return this.http.get<Trip[]>(url);
  }

  // create a new trip (admin-only)
  create(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(this.base, trip);
  }

  // update an existing trip by its unique code
  update(code: string, patch: Partial<Trip>): Observable<Trip> {
    return this.http.put<Trip>(`${this.base}/${encodeURIComponent(code)}`, patch);
  }

  // delete a trip by code
  remove(code: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${encodeURIComponent(code)}`);
  }
}
