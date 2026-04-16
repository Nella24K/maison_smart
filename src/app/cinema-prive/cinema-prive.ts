import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CinemaTopbarComponent } from './cinema-topbar';

@Component({
  selector: 'app-cinema-prive',
  standalone: true,
  imports: [CinemaTopbarComponent, RouterLink],
  templateUrl: './cinema-prive.html',
  styleUrl: './cinema-prive.css'
})
export class CinemaPriveComponent {}
