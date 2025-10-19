import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './trip-edit.component.html',
  styleUrls: ['./trip-edit.component.css']
})
export class TripEditComponent implements OnInit {
  mode: 'create' | 'edit' = 'create';
  id: string | null = null;
  error: string | null = null;
  saving = false;

  form = this.fb.group({
    code: ['', [Validators.required, Validators.pattern(/^[A-Z0-9-]{3,10}$/)]],
    name: ['', [Validators.required, Validators.minLength(3)]],
    length: [1, [Validators.required, Validators.min(1)]],
    resort: ['', Validators.required],
    perPerson_amount: [0, [Validators.required, Validators.min(0)]],
    perPerson_currency: ['USD', Validators.required],
    dates_start: ['', Validators.required],
    dates_end: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', [Validators.required, Validators.maxLength(1000)]]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private tripSvc: TripService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id && this.id !== 'new') {
      this.mode = 'edit';
      this.tripSvc.getById(this.id).subscribe({
        next: (trip: Trip) => {
          this.form.patchValue({
            code: trip.code,
            name: trip.name,
            length: trip.length,
            resort: trip.resort,
            perPerson_amount: trip.perPerson?.amount ?? 0,
            perPerson_currency: trip.perPerson?.currency ?? 'USD',
            dates_start: new Date(trip.dates.start).toISOString().substring(0,10),
            dates_end: new Date(trip.dates.end).toISOString().substring(0,10),
            image: trip.image,
            description: trip.description
          });
        },
        error: err => { this.error = 'Failed to load trip.'; console.error(err); }
      });
    }
  }

  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.saving = true;
    const v = this.form.value;
    const payload: Trip = {
      code: v.code!, name: v.name!, length: Number(v.length), resort: v.resort!,
      perPerson: { amount: Number(v.perPerson_amount), currency: v.perPerson_currency as any },
      dates: { start: new Date(v.dates_start as string), end: new Date(v.dates_end as string) },
      image: v.image!, description: v.description!
    };
    const req = this.mode === 'create' ? this.tripSvc.create(payload) : this.tripSvc.update(this.id!, payload);
    req.subscribe({
      next: () => this.router.navigate(['/trips']),
      error: err => { this.error = 'Save failed.'; this.saving = false; console.error(err); }
    });
  }
}
