import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { ExternalMediaResult } from '../models/external-media.model';
import { MediaRequest, MediaType } from '../models/media.model';
import { MediaService } from '../services/media.service';

@Component({
  selector: 'app-external-media-detail-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page detail-page">
      <a routerLink="/discover" class="back-link">Back to Discover</a>

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }

      @if (loading) {
        <p class="panel">Loading details...</p>
      } @else if (media) {
        <article class="hero-panel">
          @if (media.posterPath) {
            <img class="poster" [src]="getPosterUrl(media.posterPath)" [alt]="media.title + ' poster'">
          } @else {
            <div class="poster poster-placeholder">{{ media.title }}</div>
          }

          <div class="details">
            <p class="eyebrow">{{ displayMediaType(media.mediaType) }} - {{ getReleaseYear() }}</p>
            <h1>{{ media.title }}</h1>

            @if (media.genres) {
              <p class="genres">{{ media.genres }}</p>
            }

            <p class="overview">{{ media.overview || 'No summary is available.' }}</p>

            <form class="save-form" (ngSubmit)="saveToLibrary()">
              <label>
                My Rating
                <input name="rating" type="number" min="0" max="10" step="0.1" [(ngModel)]="rating" placeholder="Optional">
              </label>

              <label class="checkbox-row">
                <input name="completed" type="checkbox" [(ngModel)]="completed">
                {{ media.mediaType === 'GAME' ? 'Played' : 'Watched' }}
              </label>

              @if (isLoggedIn()) {
                <button type="submit" [disabled]="saving">{{ saving ? 'Saving...' : 'Save to Library' }}</button>
              } @else {
                <a routerLink="/login" class="button-link">Login to Save</a>
              }
            </form>
          </div>
        </article>
      }
    </section>
  `,
  styles: [`
    .detail-page,
    .details {
      display: grid;
      gap: 1rem;
    }

    .back-link,
    .button-link {
      width: fit-content;
      font-weight: 800;
      text-decoration: none;
    }

    .button-link {
      border-radius: 6px;
      padding: 0.65rem 0.9rem;
      color: #111111;
      background: #d4d4d8;
    }

    .hero-panel {
      display: grid;
      grid-template-columns: minmax(220px, 300px) 1fr;
      gap: 1.5rem;
      border: 1px solid #27272a;
      border-radius: 8px;
      padding: 1.25rem;
      background: #18181b;
      box-shadow: 0 20px 45px rgb(0 0 0 / 24%);
    }

    .poster {
      width: 100%;
      aspect-ratio: 2 / 3;
      border-radius: 8px;
      object-fit: cover;
      background: #111111;
    }

    .poster-placeholder {
      display: grid;
      place-items: center;
      padding: 1rem;
      font-size: 1.4rem;
      font-weight: 900;
      text-align: center;
    }

    .details {
      align-content: start;
    }

    h1,
    p {
      margin: 0;
    }

    h1 {
      font-size: clamp(2rem, 5vw, 3.5rem);
      line-height: 1;
    }

    .eyebrow,
    .genres {
      color: #a1a1aa;
      font-weight: 700;
    }

    .overview {
      max-width: 760px;
      color: #e4e4e7;
      line-height: 1.65;
    }

    .save-form {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: 0.75rem;
      margin-top: 0.5rem;
    }

    .save-form label {
      min-width: 150px;
    }

    .checkbox-row {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding-bottom: 0.55rem;
    }

    .checkbox-row input {
      width: auto;
    }

    @media (max-width: 800px) {
      .hero-panel {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ExternalMediaDetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);
  private mediaService = inject(MediaService);

  media: ExternalMediaResult | null = null;
  rating: number | null = null;
  completed = false;
  loading = false;
  saving = false;
  errorMessage = '';

  ngOnInit(): void {
    const type = this.route.snapshot.paramMap.get('type');
    const id = this.route.snapshot.paramMap.get('id');

    if (!type || !id) {
      this.errorMessage = 'Invalid media details link.';
      return;
    }

    this.loading = true;
    const request = type === 'film'
      ? this.mediaService.getExternalFilmDetails(id)
      : type === 'show'
        ? this.mediaService.getExternalShowDetails(id)
        : this.mediaService.getExternalGameDetails(id);

    request.subscribe({
      next: (media) => {
        this.media = media;
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Could not load media details.';
      }
    });
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  saveToLibrary(): void {
    if (!this.media || !this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.saving = true;
    this.errorMessage = '';
    const request: MediaRequest = {
      title: this.media.title,
      rating: this.rating === null ? null : Number(this.rating),
      mediaType: this.media.mediaType,
      completed: this.completed,
      posterPath: this.media.posterPath,
      overview: this.media.overview,
      releaseDate: this.media.releaseDate,
      genres: this.media.genres,
      externalId: this.media.externalId,
      externalSource: this.media.externalSource
    };

    this.mediaService.createMedia(request).subscribe({
      next: (response) => {
        this.saving = false;

        if (!response.success) {
          this.errorMessage = response.message ?? 'Could not save this title.';
          return;
        }

        this.router.navigate(['/media', response.data.id]);
      },
      error: (error) => {
        this.saving = false;
        this.errorMessage = this.getErrorMessage(error, 'Could not save this title.');
      }
    });
  }

  getPosterUrl(posterPath: string): string {
    if (posterPath.startsWith('http')) {
      return posterPath;
    }

    if (posterPath.startsWith('//')) {
      return `https:${posterPath}`;
    }

    return `https://image.tmdb.org/t/p/w500${posterPath}`;
  }

  getReleaseYear(): string {
    return this.media?.releaseDate?.slice(0, 4) ?? 'Unknown year';
  }

  displayMediaType(mediaType: MediaType): string {
    return mediaType === 'FILM'
      ? 'Film'
      : mediaType.charAt(0) + mediaType.slice(1).toLowerCase();
  }

  private getErrorMessage(error: {
    status?: number;
    message?: string;
    error?: string | { message?: string; data?: Record<string, string> };
  }, fallback: string): string {
    if (typeof error.error === 'string' && error.error.trim()) {
      return error.error;
    }

    if (typeof error.error === 'object') {
      if (error.error.message) {
        const validationDetails = error.error.data
          ? Object.values(error.error.data).join(' ')
          : '';
        return validationDetails
          ? `${error.error.message}: ${validationDetails}`
          : error.error.message;
      }
    }

    if (error.status) {
      return `${fallback} (HTTP ${error.status})`;
    }

    return error.message ?? fallback;
  }
}
