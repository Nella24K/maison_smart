import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly currentYear = new Date().getFullYear();
  private readonly router = inject(Router);
  readonly showFooter = signal(this.shouldShowFooter(this.router.url));
  readonly showSiteHeader = signal(this.shouldShowSiteHeader(this.router.url));

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => this.applyRoute(this.router.url));
  }

  private applyRoute(url: string): void {
    this.showFooter.set(this.shouldShowFooter(url));
    this.showSiteHeader.set(this.shouldShowSiteHeader(url));
  }

  private shouldShowFooter(url: string): boolean {
    const path = this.pathOnly(url);
    if (path === '/fondateur') return false;
    if (path === '/cinema-prive') return false;
    if (path === '/securite-avancee') return false;
    if (path === '/confort-plus') return false;
    if (this.isMurVideoPath(path)) return false;
    if (this.isServiceSoonPath(path)) return false;
    return true;
  }

  private isServiceSoonPath(path: string): boolean {
    return (
      path === '/systeme-multiroom' ||
      path === '/systemes-solaires' ||
      path === '/systemes-hoteliers'
    );
  }

  private shouldShowSiteHeader(url: string): boolean {
    const path = this.pathOnly(url);
    if (this.isMurVideoPath(path)) return false;
    if (path === '/cinema-prive') return false;
    return true;
  }

  private isMurVideoPath(path: string): boolean {
    return path === '/mur-video' || path.startsWith('/mur-video/');
  }

  private pathOnly(url: string): string {
    return url.split('?')[0].split('#')[0];
  }
}
