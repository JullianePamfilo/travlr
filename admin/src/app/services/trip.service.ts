import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TripService {
  private base = `${environment.apiBase}/trips`;
  constructor(private http: HttpClient) {}
  list(): Observable<Trip[]> { return this.http.get<Trip[]>(this.base); }
  getById(id: string): Observable<Trip> { return this.http.get<Trip>(`${this.base}/${id}`); }
  create(trip: Trip): Observable<Trip> { return this.http.post<Trip>(this.base, trip); }
  update(id: string, trip: Partial<Trip>): Observable<Trip> { return this.http.put<Trip>(`${this.base}/${id}`, trip); }
  remove(id: string): Observable<{message: string}> { return this.http.delete<{message: string}>(`${this.base}/${id}`); }
}
