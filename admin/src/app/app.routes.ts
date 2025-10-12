import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'trips' },
  { path: 'trips', loadComponent: () => import('./components/trip-list/trip-list.component').then(m => m.TripListComponent) },
  { path: 'trips/new', loadComponent: () => import('./components/trip-edit/trip-edit.component').then(m => m.TripEditComponent) },
  { path: 'trips/:id/edit', loadComponent: () => import('./components/trip-edit/trip-edit.component').then(m => m.TripEditComponent) },
  { path: '**', redirectTo: 'trips' }
];
