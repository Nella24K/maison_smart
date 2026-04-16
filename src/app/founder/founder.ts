import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-founder',
  standalone: true,
  templateUrl: './founder.html',
  styleUrl: './founder.css'
})
export class FounderComponent {
  readonly photoFailed = signal(false);

  onPhotoError(): void {
    this.photoFailed.set(true);
  }
}
