import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

export interface SecuritySystem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-securite-avancee',
  standalone: true,
  templateUrl: './securite-avancee.html',
  styleUrl: './securite-avancee.css'
})
export class SecuriteAvanceeComponent {
  private readonly sanitizer = inject(DomSanitizer);

  /**
   * Identifiant YouTube (partie après `v=` dans l’URL watch).
   * Ex. https://www.youtube.com/watch?v=70kNkZtGu1Q → `70kNkZtGu1Q`
   * Mettre `null` pour désactiver l’embed et utiliser `videoSrc` ou le lecteur factice.
   */
  readonly youtubeVideoId = signal<string | null>('70kNkZtGu1Q');

  /**
   * Vidéo fichier direct (MP4/WebM dans `public/` ou URL). Utilisée seulement si `youtubeVideoId` est `null`.
   */
  readonly videoSrc = signal<string | null>(null);

  /** Image d’affiche optionnelle pour la vidéo (même principe : chemin depuis la racine du site). */
  readonly videoPoster = signal<string | null>(null);

  readonly systems: SecuritySystem[] = [
    { id: 'serrure', label: 'Serrure intelligente' },
    { id: 'camera', label: 'Caméra de surveillance' },
    { id: 'gaz', label: 'Système de détection de gaz' },
    { id: 'inondation', label: "Système de détection d'inondation" },
    { id: 'mouvement', label: 'Système de détection de mouvement' },
    { id: 'incendie', label: "Système de détection d'incendie" },
    { id: 'portail', label: 'Portails motorisés' },
    { id: 'cloture', label: 'Clôture électrique connectée' },
    { id: 'visiophone', label: 'Visiophone connecté' }
  ];

  readonly selectedId = signal<string | null>(null);

  readonly selectedSystem = computed(() => {
    const id = this.selectedId();
    if (!id) return null;
    return this.systems.find((s) => s.id === id) ?? null;
  });

  select(id: string): void {
    this.selectedId.set(id);
  }

  youtubeEmbedUrl(id: string): SafeResourceUrl {
    const url = `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
