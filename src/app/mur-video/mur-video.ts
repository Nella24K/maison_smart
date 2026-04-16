import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MurVideoTopbarComponent } from './mur-video-topbar';

@Component({
  selector: 'app-mur-video',
  standalone: true,
  imports: [RouterLink, MurVideoTopbarComponent],
  templateUrl: './mur-video.html',
  styleUrl: './mur-video.css'
})
export class MurVideoComponent {}
