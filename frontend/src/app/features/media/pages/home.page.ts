import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';
import { TmdbMovie } from '../models/tmdb-movie.model';
import { MediaService } from '../services/media.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page home-page">
      <section class="hero">
        <div>
          <p class="eyebrow">Track what matters</p>
          <h1>Build a library around what you actually watch.</h1>
          <p class="hero-copy">Browse trending films for free. Log in when you want to save ratings, reviews, watched dates, and your personal timeline.</p>

          <div class="hero-actions">
            @if (isLoggedIn()) {
              <a routerLink="/library" class="button-link">Open Library</a>
            } @else {
              <a routerLink="/register" class="button-link">Sign Up Free</a>
              <a routerLink="/login" class="button-link secondary-link">Login</a>
            }
            <a routerLink="/discover" class="button-link secondary-link">Discover</a>
          </div>
        </div>
      </section>

      <section class="panel trending-panel">
        <div class="section-heading">
          <div>
            <h2>Recently Trending</h2>
            <p>Popular films from TMDB right now.</p>
          </div>
          <div class="carousel-actions">
            <button type="button" class="secondary" (click)="scrollTrending(-1)">&lt;</button>
            <button type="button" class="secondary" (click)="scrollTrending(1)">&gt;</button>
            <a routerLink="/discover">See more</a>
          </div>
        </div>

        @if (loading) {
          <p>Loading trending films...</p>
        } @else if (errorMessage) {
          <p class="muted">{{ errorMessage }}</p>
        } @else {
          <div class="trending-row" #trendingRow>
            @for (movie of trendingMovies; track movie.id) {
              <button type="button" class="trend-card" (click)="openMovie(movie)">
                @if (movie.poster_path) {
                  <img [src]="getPosterUrl(movie.poster_path)" [alt]="movie.title + ' poster'">
                } @else {
                  <span class="poster-placeholder">{{ movie.title }}</span>
                }
                <span>{{ movie.title }}</span>
                <small>TMDB {{ formatRating(movie.vote_average) }}</small>
              </button>
            }
          </div>
        }
      </section>
    </section>
  `,
  styles: [`
    .home-page {
      display: grid;
      gap: 1.25rem;
    }

    .hero {
      min-height: 360px;
      display: grid;
      align-items: end;
      border: 1px solid #27272a;
      border-radius: 12px;
      padding: 2rem;
      background:
        linear-gradient(135deg, rgb(161 161 170 / 16%), transparent 45%),
        linear-gradient(45deg, rgb(63 63 70 / 28%), transparent 52%),
        #111111;
      box-shadow: 0 24px 70px rgb(0 0 0 / 28%);
    }

    .eyebrow,
    .hero-copy,
    .section-heading p,
    .muted {
      color: #a1a1aa;
    }

    h1,
    h2,
    p {
      margin-top: 0;
    }

    h1 {
      max-width: 760px;
      font-size: clamp(2.2rem, 5vw, 4.7rem);
      line-height: 1;
      margin-bottom: 1rem;
    }

    .hero-copy {
      max-width: 650px;
      font-size: 1.08rem;
      line-height: 1.6;
    }

    .hero-actions,
    .section-heading,
    .carousel-actions {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-wrap: wrap;
    }

    .button-link {
      border: 1px solid rgb(212 212 216 / 18%);
      border-radius: 6px;
      padding: 0.65rem 0.9rem;
      color: #111111;
      font-weight: 800;
      text-decoration: none;
      background: #d4d4d8;
    }

    .secondary-link {
      color: #e5e7eb;
      background: #27272a;
    }

    .trending-panel {
      display: grid;
      gap: 1rem;
    }

    .section-heading {
      justify-content: space-between;
    }

    .section-heading h2,
    .section-heading p {
      margin-bottom: 0;
    }

    .trending-row {
      display: flex;
      gap: 1rem;
      overflow-x: auto;
      scroll-behavior: smooth;
      padding-bottom: 0;
      scrollbar-width: none;
    }

    .trending-row::-webkit-scrollbar {
      display: none;
    }

    .trend-card {
      display: grid;
      gap: 0.4rem;
      flex: 0 0 140px;
      padding: 0;
      color: #e5e7eb;
      font-weight: 800;
      text-align: left;
      text-decoration: none;
      background: transparent;
    }

    .trend-card:hover {
      background: transparent;
    }

    .trend-card img,
    .poster-placeholder {
      width: 100%;
      aspect-ratio: 2 / 3;
      border: 1px solid #27272a;
      border-radius: 8px;
      object-fit: cover;
      background: #18181b;
      box-shadow: 0 12px 25px rgb(0 0 0 / 25%);
    }

    .poster-placeholder {
      display: grid;
      place-items: center;
      padding: 0.75rem;
      text-align: center;
    }

    small {
      color: #d4d4d8;
    }
  `]
})
export class HomePage {
  private authService = inject(AuthService);
  private mediaService = inject(MediaService);
  private router = inject(Router);

  @ViewChild('trendingRow') trendingRow?: ElementRef<HTMLDivElement>;

  trendingMovies: TmdbMovie[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadTrending();
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  loadTrending(): void {
    this.loading = true;
    this.errorMessage = '';

    this.mediaService.discoverExternalMovies(1, 20, 'popularity', 'desc', 0, 0).subscribe({
      next: (response) => {
        this.loading = false;
        this.trendingMovies = response.results.slice(0, 12);
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Trending needs the backend to allow public access to /api/external/**.';
      }
    });
  }

  getPosterUrl(posterPath: string): string {
    return `https://image.tmdb.org/t/p/w200${posterPath}`;
  }

  formatRating(rating: number | null): string {
    return rating === null ? 'NR' : rating.toFixed(1);
  }

  scrollTrending(direction: number): void {
    this.trendingRow?.nativeElement.scrollBy({ left: direction * 420, behavior: 'smooth' });
  }

  openMovie(movie: TmdbMovie): void {
    this.router.navigate(['/discover/film', movie.id]);
  }
}
