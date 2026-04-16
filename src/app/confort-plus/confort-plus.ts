import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/** Catégorie cliquable — modifiez le tableau `categories` selon vos besoins. */
export interface ComfortCategory {
  id: string;
  label: string;
}

@Component({
  selector: 'app-confort-plus',
  standalone: true,
  templateUrl: './confort-plus.html',
  styleUrls: ['../securite-avancee/securite-avancee.css']
})
export class ConfortPlusComponent {
  private readonly sanitizer = inject(DomSanitizer);

  /** ID YouTube (`v=` dans l’URL). `null` = pas d’embed YouTube. */
  readonly youtubeVideoId = signal<string | null>(null);

  /** Fichier vidéo direct (public/ ou URL). Utilisé si `youtubeVideoId` est `null`. */
  readonly videoSrc = signal<string | null>(null);

  readonly videoPoster = signal<string | null>(null);

  /** Remplacez ces libellés / ids par vos vraies catégories. */
  readonly categories: ComfortCategory[] = [
    { id: 'chauffage', label: 'Chauffage connecté' },
    { id: 'eclairage', label: "Éclairage d'ambiance" },
    { id: 'volets', label: 'Volets et stores motorisés' },
    { id: 'clim', label: 'Climatisation intelligente' },
    { id: 'scenarios', label: 'Scénarios confort' }
  ];

  readonly selectedId = signal<string | null>(null);

  readonly selectedCategory = computed(() => {
    const id = this.selectedId();
    if (!id) return null;
    return this.categories.find((c) => c.id === id) ?? null;
  });

  select(id: string): void {
    this.selectedId.set(id);
  }

  youtubeEmbedUrl(id: string): SafeResourceUrl {
    const url = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
