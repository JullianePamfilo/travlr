// src/app/app.ts
// I include RouterLink for nav, RouterOutlet for pages, and my ToastComponent globally.

import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ToastComponent } from './ui/toast.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, ToastComponent], 
  templateUrl: './app.html'
})
export class App {}
