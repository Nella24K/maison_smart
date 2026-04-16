import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-mur-video-topbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './mur-video-topbar.html',
  styleUrl: './mur-video-topbar.css'
})
export class MurVideoTopbarComponent {}
