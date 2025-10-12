import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TripListComponent } from './components/trip-list/trip-list.component';
import { TripEditComponent } from './components/trip-edit/trip-edit.component';

const routes: Routes = [
  { path: '', redirectTo: 'trips', pathMatch: 'full' },
  { path: 'trips', component: TripListComponent },
  { path: 'trips/new', component: TripEditComponent },
  { path: 'trips/:id/edit', component: TripEditComponent },
  { path: '**', redirectTo: 'trips' }
];

@NgModule({ imports: [RouterModule.forRoot(routes)], exports: [RouterModule] })
export class AppRoutingModule {}
