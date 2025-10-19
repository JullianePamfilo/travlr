// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { TripsListComponent } from './trips/trips-list.component';
import { AddTripComponent } from './trips/add-trip.component';
import { EditTripComponent } from './trips/edit-trip.component';
import { LoginComponent } from './auth/login.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'trips', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'trips', component: TripsListComponent, canActivate: [authGuard] },
  { path: 'trips/new', component: AddTripComponent, canActivate: [authGuard] },
  { path: 'trips/edit/:code', component: EditTripComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'trips' }
];
