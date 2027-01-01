import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { ExternalMediaResult } from '../models/external-media.model';
import {
  TmdbMovie,
  TmdbMovieSearchResponse,
  TmdbShow,
  TmdbShowSearchResponse
} from '../models/tmdb-movie.model';
import { MediaService } from '../services/media.service';

@Component({
  selector: 'app-discover-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page discover-page">
      <div class="page-header">
        <div>
          <h1>Discover</h1>
          <p>Find something worth watching.</p>
        </div>

        @if (discoverType !== 'games') {
        <div class="pager">
          <span class="result-badge">{{ activeResultCount | number }} results</span>
          <button type="button" class="secondary" (click)="previousPage()" [disabled]="loading || discoverPage <= 1">
            Previous
          </button>
          <span>Page {{ discoverPage }}</span>
          <button type="button" class="secondary" (click)="nextPage()" [disabled]="loading || discoverPage >= totalPages">
            Next
          </button>
        </div>
        }
      </div>

      <div class="discover-tabs">
        <button type="button" class="secondary" [class.active]="discoverType === 'movies'" (click)="setDiscoverType('movies')">
          Films
        </button>
        <button type="button" class="secondary" [class.active]="discoverType === 'shows'" (click)="setDiscoverType('shows')">
          Shows
        </button>
        <button type="button" class="secondary" [class.active]="discoverType === 'games'" (click)="setDiscoverType('games')">
          Games
        </button>
      </div>

      @if (discoverType !== 'games') {
        <form class="panel toolbar" (ngSubmit)="searchTitles()">
          <label>
            Search
            <input name="query" [(ngModel)]="query" [placeholder]="discoverType === 'movies' ? 'Film title' : 'Show title'">
          </label>

          <label>
            Min Rating
            <input name="minTmdbRating" type="number" min="0" max="10" step="0.1" [(ngModel)]="minTmdbRating">
          </label>

          <label class="slider-label">
            Min Votes
            <span>{{ minVoteCount | number }}</span>
            <input name="minVoteCount" type="range" min="0" max="10000" step="100" [(ngModel)]="minVoteCount">
          </label>

          <div class="sort-controls">
            <button type="button" class="secondary" [class.active]="sortBy === 'score'" (click)="setSort('score')">
              Score
            </button>
            <button type="button" class="secondary" [class.active]="sortBy === 'releaseDate'" (click)="setSort('releaseDate')">
              Release
            </button>
            <button type="button" class="secondary" (click)="toggleSortDirection()">
              {{ sortDirection === 'desc' ? 'High-Low' : 'Low-High' }}
            </button>
          </div>

          <button type="submit" [disabled]="loading">Search</button>
          <button type="button" class="secondary" (click)="loadDiscover(1)" [disabled]="loading">Browse</button>
        </form>
      } @else {
        <form class="panel game-toolbar" (ngSubmit)="searchTitles()">
          <label>
            Search
            <input name="query" [(ngModel)]="query" placeholder="Game title" required>
          </label>
          <button type="submit" [disabled]="loading || !query.trim()">Search Games</button>
        </form>
      }

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }

      @if (successMessage) {
        <p class="success">{{ successMessage }}</p>
      }

      @if (loading) {
        <p class="panel">Loading {{ discoverType === 'movies' ? 'films' : discoverType }}...</p>
      } @else {
        <div class="poster-grid">
          @if (discoverType === 'movies') {
            @for (movie of movies; track movie.id) {
              <button type="button" class="poster-card" (click)="openMovie(movie)">
                @if (movie.poster_path) {
                  <img [src]="getPosterUrl(movie.poster_path)" [alt]="movie.title + ' poster'">
                } @else {
                  <span class="poster-placeholder">No Poster</span>
                }

                <span class="poster-rating">TMDB {{ formatRating(movie.vote_average) }}</span>
              </button>
            } @empty {
              <p class="panel">No films match these filters.</p>
            }
          } @else if (discoverType === 'shows') {
            @for (show of shows; track show.id) {
              <button type="button" class="poster-card" (click)="openShow(show)">
                @if (show.poster_path) {
                  <img [src]="getPosterUrl(show.poster_path)" [alt]="show.name + ' poster'">
                } @else {
                  <span class="poster-placeholder">No Poster</span>
                }

                <span class="poster-rating">TMDB {{ formatRating(show.vote_average) }}</span>
              </button>
            } @empty {
              <p class="panel">No shows match these filters.</p>
            }
          } @else {
            @for (game of games; track game.externalId) {
              <button type="button" class="poster-card" (click)="openGame(game)">
                @if (game.posterPath) {
                  <img [src]="getPosterUrl(game.posterPath)" [alt]="game.title + ' cover'">
                } @else {
                  <span class="poster-placeholder">No Cover</span>
                }
                <span class="poster-title">{{ game.title }}</span>
              </button>
            } @empty {
              <p class="panel">Search for a game to see results.</p>
            }
          }
        </div>
      }

    </section>
  `,
  styles: [`
    .discover-page {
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
      margin-top: 0;
    }

    .page-header p,
    .eyebrow {
      color: #a1a1aa;
    }

    .toolbar {
      display: grid;
      grid-template-columns: minmax(180px, 1fr) 120px minmax(180px, 230px) auto auto auto;
      align-items: end;
      gap: 0.75rem;
    }

    .game-toolbar {
      display: grid;
      grid-template-columns: minmax(220px, 1fr) auto;
      align-items: end;
      gap: 0.75rem;
    }

    .slider-label {
      grid-template-columns: 1fr auto;
      align-items: center;
    }

    .slider-label input {
      grid-column: 1 / -1;
      padding-inline: 0;
    }

    .pager {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .result-badge {
      border: 1px solid #3f3f46;
      border-radius: 999px;
      padding: 0.35rem 0.7rem;
      color: #e4e4e7;
      font-weight: 800;
      background: #27272a;
    }

    .discover-tabs {
      display: flex;
      gap: 0.5rem;
    }

    .discover-tabs .active {
      color: #111111;
      background: #d4d4d8;
    }

    .sort-controls {
      display: flex;
      gap: 0.4rem;
      align-items: end;
    }

    .sort-controls button {
      white-space: nowrap;
    }

    .sort-controls .active {
      color: #111111;
      background: #d4d4d8;
    }

    .pager span {
      color: #d4d4d8;
      font-weight: 700;
      white-space: nowrap;
    }

    .poster-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 1.1rem;
    }

    .poster-card {
      display: grid;
      gap: 0.45rem;
      padding: 0;
      color: #e5e7eb;
      text-align: left;
      background: transparent;
    }

    .poster-card:hover {
      background: transparent;
    }

    .poster-card img,
    .poster-placeholder {
      width: 100%;
      aspect-ratio: 2 / 3;
      border: 1px solid #27272a;
      border-radius: 8px;
      object-fit: cover;
      background: #18181b;
      box-shadow: 0 16px 30px rgb(0 0 0 / 30%);
      transition: transform 150ms ease, border-color 150ms ease;
    }

    .poster-card:hover img,
    .poster-card:hover .poster-placeholder {
      border-color: #d4d4d8;
      transform: translateY(-3px);
    }

    .poster-placeholder {
      display: grid;
      place-items: center;
      color: #a1a1aa;
      font-weight: 700;
      text-align: center;
    }

    .poster-rating {
      justify-self: center;
      color: #d4d4d8;
      font-weight: 800;
      font-size: 0.95rem;
    }

    .poster-title {
      display: -webkit-box;
      min-height: 2.5rem;
      overflow: hidden;
      color: #d4d4d8;
      font-weight: 800;
      line-height: 1.25;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }

    @media (max-width: 800px) {
      .page-header,
      .toolbar,
      .game-toolbar {
        grid-template-columns: 1fr;
      }

      .page-header {
        display: grid;
      }

    }
  `]
})
export class DiscoverPage {
  private mediaService = inject(MediaService);
  private router = inject(Router);

  query = '';
  discoverType: 'movies' | 'shows' | 'games' = 'movies';
  movies: TmdbMovie[] = [];
  shows: TmdbShow[] = [];
  games: ExternalMediaResult[] = [];
  loading = false;
  errorMessage = '';
  successMessage = '';
  discoverPage = 1;
  totalPages = 1;
  pageSize = 100;
  minTmdbRating = 0;
  minVoteCount = 500;
  sortBy: 'score' | 'releaseDate' = 'score';
  sortDirection: 'asc' | 'desc' = 'desc';

  get activeResultCount(): number {
    if (this.discoverType === 'movies') {
      return this.movies.length;
    }

    return this.discoverType === 'shows' ? this.shows.length : this.games.length;
  }

  ngOnInit(): void {
    this.loadDiscover(1);
  }

  setDiscoverType(discoverType: 'movies' | 'shows' | 'games'): void {
    this.discoverType = discoverType;
    this.errorMessage = '';
    this.successMessage = '';
    this.query = '';

    if (discoverType === 'games') {
      this.discoverPage = 1;
      this.totalPages = 1;
      return;
    }

    if (discoverType === 'movies' && this.movies.length === 0) {
      this.loadDiscover(1);
    }

    if (discoverType === 'shows' && this.shows.length === 0) {
      this.loadDiscover(1);
    }
  }

  loadDiscover(page: number): void {
    if (this.discoverType === 'games') {
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.query = '';

    const request: Observable<TmdbMovieSearchResponse | TmdbShowSearchResponse> = this.discoverType === 'movies'
      ? this.mediaService.discoverExternalMovies(
          page,
          this.pageSize,
          this.sortBy,
          this.sortDirection,
          Number(this.minTmdbRating || 0),
          Number(this.minVoteCount || 0)
        )
      : this.mediaService.discoverExternalShows(
          page,
          this.pageSize,
          this.sortBy,
          this.sortDirection,
          Number(this.minTmdbRating || 0),
          Number(this.minVoteCount || 0)
        );

    request.subscribe({
      next: (response) => {
        this.loading = false;

        if (this.discoverType === 'movies') {
          this.movies = response.results as TmdbMovie[];
        } else {
          this.shows = response.results as TmdbShow[];
        }

        this.discoverPage = response.page ?? page;
        this.totalPages = response.total_pages ?? 1;
      },
      error: (error) => {
        this.loading = false;
        const label = this.discoverType === 'movies' ? 'films' : 'shows';
        this.errorMessage = this.getErrorMessage(error, `Could not load ${label}.`);
      }
    });
  }

  searchTitles(): void {
    if (!this.query.trim()) {
      if (this.discoverType === 'games') {
        this.errorMessage = 'Enter a game title.';
        return;
      }

      this.loadDiscover(1);
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    if (this.discoverType === 'games') {
      this.mediaService.searchExternalGames(this.query.trim()).subscribe({
        next: (response) => {
          this.loading = false;
          this.games = response;
          this.discoverPage = 1;
          this.totalPages = 1;
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = this.getErrorMessage(error, 'Could not search games.');
        }
      });
      return;
    }

    if (this.discoverType === 'movies') {
      this.mediaService.searchExternalMovies(this.query.trim()).subscribe({
      next: (response) => {
        this.loading = false;
        this.movies = response.map((result) => this.externalToMovie(result));
        this.discoverPage = 1;
        this.totalPages = 1;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = this.getErrorMessage(error, `Could not search ${this.discoverType === 'movies' ? 'films' : 'shows'}.`);
      }
      });
      return;
    }

    this.mediaService.searchExternalShows(this.query.trim()).subscribe({
      next: (response) => {
        this.loading = false;
        this.shows = response.map((result) => this.externalToShow(result));
        this.discoverPage = 1;
        this.totalPages = 1;
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = this.getErrorMessage(error, 'Could not search shows.');
      }
    });
  }

  setSort(sortBy: 'score' | 'releaseDate'): void {
    this.sortBy = sortBy;
    this.sortDirection = 'desc';
    this.loadDiscover(1);
  }

  toggleSortDirection(): void {
    this.sortDirection = this.sortDirection === 'desc' ? 'asc' : 'desc';
    this.loadDiscover(1);
  }

  openMovie(movie: TmdbMovie): void {
    this.router.navigate(['/discover/film', movie.id]);
  }

  openShow(show: TmdbShow): void {
    this.router.navigate(['/discover/show', show.id]);
  }

  openGame(game: ExternalMediaResult): void {
    this.router.navigate(['/discover/game', game.externalId]);
  }

  previousPage(): void {
    if (this.discoverPage > 1) {
      this.loadDiscover(this.discoverPage - 1);
    }
  }

  nextPage(): void {
    if (this.discoverPage < this.totalPages) {
      this.loadDiscover(this.discoverPage + 1);
    }
  }

  getPosterUrl(posterPath: string): string {
    if (posterPath.startsWith('http://') || posterPath.startsWith('https://')) {
      return posterPath;
    }

    if (posterPath.startsWith('//')) {
      return `https:${posterPath}`;
    }

    return `https://image.tmdb.org/t/p/w200${posterPath}`;
  }

  getReleaseYear(movie: TmdbMovie): string {
    if (!movie.release_date) {
      return 'Unknown year';
    }

    return movie.release_date.slice(0, 4);
  }

  formatRating(rating: number | null): string {
    return rating === null ? 'NR' : rating.toFixed(1);
  }

  private externalToMovie(result: ExternalMediaResult): TmdbMovie {
    return {
      id: Number(result.externalId),
      title: result.title,
      overview: result.overview ?? '',
      release_date: result.releaseDate ?? '',
      vote_average: null,
      vote_count: 0,
      poster_path: result.posterPath
    };
  }

  private externalToShow(result: ExternalMediaResult): TmdbShow {
    return {
      id: Number(result.externalId),
      name: result.title,
      overview: result.overview ?? '',
      first_air_date: result.releaseDate ?? '',
      vote_average: null,
      vote_count: 0,
      poster_path: result.posterPath
    };
  }

  private getErrorMessage(error: { status?: number; error?: { message?: string } }, fallback: string): string {
    if (error.status === 401 || error.status === 403) {
      return 'Please log in again.';
    }

    return error.error?.message ?? fallback;
  }

}
