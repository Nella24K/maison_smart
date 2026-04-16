import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-service-soon',
  standalone: true,
  templateUrl: './service-soon.html',
  styleUrl: './service-soon.css'
})
export class ServiceSoonComponent {
  private readonly route = inject(ActivatedRoute);

  readonly serviceName = toSignal(
    this.route.data.pipe(map((d) => (d['serviceName'] as string) ?? 'cette prestation')),
    { initialValue: 'cette prestation' }
  );
}
