import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Media, MediaType } from '../models/media.model';
import { MediaService } from '../services/media.service';

@Component({
  selector: 'app-media-collection-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page collection-page">
      <a routerLink="/library" class="back-link">Back to Library</a>

      <div class="page-header">
        <div>
          <h1>{{ pageTitle }}</h1>
          <p>{{ mediaItems.length }} titles loaded.</p>
        </div>
      </div>

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }

      @if (loading) {
        <p class="panel">Loading titles...</p>
      } @else {
        <div class="poster-grid">
          @for (media of mediaItems; track media.id) {
            <a class="poster-card" [routerLink]="['/media', media.id]">
              @if (getPosterPath(media)) {
                <img [src]="getPosterUrl(getPosterPath(media)!)" [alt]="media.title + ' poster'">
              } @else {
                <span class="poster-placeholder">{{ media.title }}</span>
              }
              <span>{{ media.title }}</span>
              <small>{{ displayMediaType(media.mediaType) }} - {{ media.rating ?? 'NR' }}</small>
            </a>
          } @empty {
            <p class="panel">No titles found.</p>
          }
        </div>
      }
    </section>
  `,
  styles: [`
    .collection-page {
      display: grid;
      gap: 1rem;
    }

    .back-link {
      width: fit-content;
      font-weight: 800;
      text-decoration: none;
    }

    h1,
    p {
      margin-top: 0;
    }

    .page-header p {
      color: #a1a1aa;
    }

    .poster-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 1.1rem;
    }

    .poster-card {
      display: grid;
      gap: 0.45rem;
      color: #e5e7eb;
      font-weight: 800;
      text-decoration: none;
    }

    .poster-card img,
    .poster-placeholder {
      width: 100%;
      aspect-ratio: 2 / 3;
      border: 1px solid #27272a;
      border-radius: 8px;
      object-fit: cover;
      background: #111111;
      box-shadow: 0 16px 30px rgb(0 0 0 / 30%);
    }

    .poster-placeholder {
      display: grid;
      place-items: center;
      padding: 0.75rem;
      text-align: center;
      overflow-wrap: anywhere;
    }

    small {
      color: #d4d4d8;
    }
  `]
})
export class MediaCollectionPage {
  private route = inject(ActivatedRoute);
  private mediaService = inject(MediaService);

  mediaItems: Media[] = [];
  loading = false;
  errorMessage = '';
  pageTitle = 'Collection';

  ngOnInit(): void {
    this.loadCollection();
  }

  loadCollection(): void {
    const view = this.route.snapshot.paramMap.get('view');
    const mediaType = this.getMediaTypeForView(view);
    const completed = view === 'consumed' || view === 'watched-films' || view === 'watched-movies' ? true : '';
    this.pageTitle = this.getTitleForView(view);

    this.loading = true;
    this.errorMessage = '';

    this.mediaService.getMediaAdvanced(0, 100, '', mediaType, completed, 'updatedAt', 'desc').subscribe({
      next: (response) => {
        this.loading = false;
        if (response.success) {
          this.mediaItems = response.data.data;
          return;
        }
        this.errorMessage = response.message ?? 'Could not load collection.';
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Could not load collection.';
      }
    });
  }

  getPosterPath(media: Media): string | null {
    return media.posterPath;
  }

  getPosterUrl(posterPath: string): string {
    if (posterPath.startsWith('http')) {
      return posterPath;
    }

    if (posterPath.startsWith('//')) {
      return `https:${posterPath}`;
    }

    return `https://image.tmdb.org/t/p/w200${posterPath}`;
  }

  displayMediaType(mediaType: MediaType): string {
    if (mediaType === 'FILM') {
      return 'Film';
    }

    return mediaType.charAt(0) + mediaType.slice(1).toLowerCase();
  }

  private getMediaTypeForView(view: string | null): MediaType | '' {
    if (view === 'films' || view === 'watched-films' || view === 'watched-movies') {
      return 'FILM';
    }

    if (view === 'shows') {
      return 'SHOW';
    }

    if (view === 'games') {
      return 'GAME';
    }

    if (view === 'books') {
      return 'BOOK';
    }

    if (view === 'comics') {
      return 'COMIC';
    }

    if (view === 'albums') {
      return 'ALBUM';
    }

    return '';
  }

  private getTitleForView(view: string | null): string {
    if (view === 'films' || view === 'watched-films' || view === 'watched-movies') {
      return view === 'films' ? 'Films' : 'Watched Films';
    }

    if (view === 'shows') {
      return 'Shows';
    }

    if (view === 'games') {
      return 'Games';
    }

    if (view === 'books') {
      return 'Books';
    }

    if (view === 'comics') {
      return 'Comics';
    }

    if (view === 'albums') {
      return 'Albums';
    }

    if (view === 'all') {
      return 'All Media';
    }

    return 'Consumed Media';
  }
}
