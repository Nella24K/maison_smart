import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs/operators';
import { MurVideoTopbarComponent } from './mur-video-topbar';
import { isMurVideoTechId, MUR_VIDEO_TECH_CONTENT, type MurVideoTechContent } from './mur-video-tech.model';

@Component({
  selector: 'app-mur-video-tech',
  standalone: true,
  imports: [MurVideoTopbarComponent],
  templateUrl: './mur-video-tech.html',
  styleUrl: './mur-video-tech.css'
})
export class MurVideoTechComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  private readonly techParam = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('tech'))),
    { initialValue: null as string | null }
  );

  readonly content = computed((): MurVideoTechContent | null => {
    const raw = this.techParam();
    if (!raw || !isMurVideoTechId(raw)) {
      return null;
    }
    return MUR_VIDEO_TECH_CONTENT[raw];
  });

  constructor() {
    this.route.paramMap.subscribe((p) => {
      const raw = p.get('tech');
      if (raw && !isMurVideoTechId(raw)) {
        void this.router.navigate(['/mur-video']);
      }
    });
  }
}
