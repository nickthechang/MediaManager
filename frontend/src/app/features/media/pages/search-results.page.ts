import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../../auth/services/auth.service';
import { ExternalMediaResult } from '../models/external-media.model';
import { Media, MediaType } from '../models/media.model';
import { MediaService } from '../services/media.service';

interface SearchResult {
  title: string;
  subtitle: string;
  tag: string;
  link: string;
  posterPath: string | null;
}

@Component({
  selector: 'app-search-results-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page search-page">
      <div class="page-header">
        <div>
          <h1>Search</h1>
          <p>Results for "{{ query || 'anything' }}".</p>
        </div>
        <span class="count-badge">{{ results.length }} results</span>
      </div>

      @if (loading) {
        <p class="panel">Searching...</p>
      } @else {
        <div class="result-list">
          @for (result of results; track result.tag + result.title + result.link) {
            <a class="result-card" [routerLink]="result.link">
              @if (result.posterPath) {
                <img [src]="getPosterUrl(result.posterPath)" [alt]="result.title + ' poster'">
              } @else {
                <span class="result-placeholder">{{ result.title.slice(0, 2).toUpperCase() }}</span>
              }

              <div>
                <span class="tag">{{ result.tag }}</span>
                <h2>{{ result.title }}</h2>
                <p>{{ result.subtitle }}</p>
              </div>
            </a>
          } @empty {
            <p class="panel">No results found.</p>
          }
        </div>

      }
    </section>
  `,
  styles: [`
    .search-page {
      display: grid;
      gap: 1rem;
    }

    .page-header {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 1rem;
    }

    h1,
    h2,
    p {
      margin: 0;
    }

    .page-header p,
    .result-card p {
      color: #a1a1aa;
    }

    .count-badge,
    .tag {
      border: 1px solid #3f3f46;
      border-radius: 999px;
      padding: 0.3rem 0.6rem;
      color: #e4e4e7;
      font-weight: 800;
      background: #27272a;
    }

    .result-list {
      display: grid;
      gap: 0.75rem;
    }

    .result-card {
      display: grid;
      grid-template-columns: 72px 1fr;
      gap: 0.9rem;
      align-items: center;
      border: 1px solid #27272a;
      border-radius: 8px;
      padding: 0.75rem;
      color: #f4f4f5;
      text-decoration: none;
      background: #18181b;
    }

    .result-card:hover {
      border-color: #d4d4d8;
    }

    .result-card img,
    .result-placeholder {
      width: 72px;
      aspect-ratio: 2 / 3;
      border-radius: 6px;
      object-fit: cover;
      background: #27272a;
    }

    .result-placeholder {
      display: grid;
      place-items: center;
      color: #d4d4d8;
      font-weight: 900;
    }

    .tag {
      display: inline-flex;
      width: fit-content;
      margin-bottom: 0.4rem;
      font-size: 0.78rem;
    }

    @media (max-width: 650px) {
      .page-header,
      .result-card {
        grid-template-columns: 1fr;
      }

      .page-header {
        display: grid;
      }
    }
  `]
})
export class SearchResultsPage {
  private route = inject(ActivatedRoute);
  private mediaService = inject(MediaService);
  private authService = inject(AuthService);

  query = '';
  results: SearchResult[] = [];
  loading = false;

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.query = params.get('q') ?? '';
      this.search();
    });
  }

  search(): void {
    if (!this.query.trim()) {
      this.results = [];
      return;
    }

    this.loading = true;
    const librarySearch = this.authService.isLoggedIn()
      ? this.mediaService.getMediaAdvanced(0, 20, this.query, '', '', 'updatedAt', 'desc').pipe(catchError(() => of(null)))
      : of(null);
    const filmSearch = this.mediaService.searchExternalMovies(this.query).pipe(catchError(() => of(null)));
    const showSearch = this.mediaService.searchExternalShows(this.query).pipe(catchError(() => of(null)));
    const gameSearch = this.mediaService.searchExternalGames(this.query).pipe(catchError(() => of(null)));

    forkJoin([librarySearch, filmSearch, showSearch, gameSearch]).subscribe(([libraryResponse, filmResponse, showResponse, gameResponse]) => {
      const libraryResults = libraryResponse?.success
        ? libraryResponse.data.data.map((media) => this.fromMedia(media))
        : [];
      const filmResults = filmResponse?.map((result) => this.fromExternalMedia(result)) ?? [];
      const showResults = showResponse?.map((result) => this.fromExternalMedia(result)) ?? [];
      const gameResults = gameResponse?.map((result) => this.fromExternalMedia(result)) ?? [];

      this.results = [...libraryResults, ...filmResults, ...showResults, ...gameResults];
      this.loading = false;
    });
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

  private fromMedia(media: Media): SearchResult {
    return {
      title: media.title,
      subtitle: `${this.displayMediaType(media.mediaType)} in your library - ${media.rating ?? 'NR'}`,
      tag: this.displayMediaType(media.mediaType),
      link: `/media/${media.id}`,
      posterPath: media.posterPath
    };
  }

  private fromExternalMedia(result: ExternalMediaResult): SearchResult {
    const type = result.mediaType.toLowerCase();
    const year = result.releaseDate ? result.releaseDate.slice(0, 4) : 'Unknown year';

    return {
      title: result.title,
      subtitle: `${result.externalSource} ${this.displayMediaType(result.mediaType).toLowerCase()} - ${year}`,
      tag: this.displayMediaType(result.mediaType),
      link: `/discover/${type}/${result.externalId}`,
      posterPath: result.posterPath
    };
  }

  private displayMediaType(mediaType: MediaType): string {
    if (mediaType === 'FILM') {
      return 'Film';
    }

    return mediaType.charAt(0) + mediaType.slice(1).toLowerCase();
  }

}
