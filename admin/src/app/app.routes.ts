import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'trips' },
  { path: 'login', loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent) },

  { path: 'trips', canActivate: [authGuard],
    loadComponent: () => import('./components/trip-list/trip-list.component').then(m => m.TripListComponent) },

  { path: 'trips/new', canActivate: [authGuard],
    loadComponent: () => import('./components/trip-edit/trip-edit.component').then(m => m.TripEditComponent) },

  { path: 'trips/:id/edit', canActivate: [authGuard],
    loadComponent: () => import('./components/trip-edit/trip-edit.component').then(m => m.TripEditComponent) },

  { path: '**', redirectTo: 'trips' }
];
