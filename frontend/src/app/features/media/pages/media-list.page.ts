import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { UserStats } from '../../auth/models/auth.model';
import { AuthService } from '../../auth/services/auth.service';
import { Media, MediaRequest, MediaType } from '../models/media.model';
import { WatchEntry } from '../models/watch-entry.model';
import { MediaService } from '../services/media.service';

@Component({
  selector: 'app-media-list-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page library-page">
      <div class="page-header">
        <div>
          <h1>Your Library</h1>
          <p>Browse by category, keep a watch history, and choose what is next.</p>
        </div>

        <div class="header-actions">
          <span class="count-badge">{{ totalElements | number }} titles</span>

          <div class="pagination">
            <button type="button" class="secondary" (click)="previousPage()" [disabled]="page === 0">Previous</button>
            <span>Page {{ page + 1 }} of {{ totalPages || 1 }}</span>
            <button type="button" class="secondary" (click)="nextPage()" [disabled]="page + 1 >= totalPages">Next</button>
          </div>
        </div>
      </div>

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }

      @if (loading) {
        <p class="panel">Loading media...</p>
      } @else {
        <section class="library-tabs">
          <button type="button" class="secondary" [class.active]="activeTab === 'profile'" (click)="activeTab = 'profile'">
            Profile
          </button>
          <button type="button" class="secondary" [class.active]="activeTab === 'media'" (click)="activeTab = 'media'">
            Media
          </button>
          <button type="button" class="secondary" [class.active]="activeTab === 'timeline'" (click)="activeTab = 'timeline'">
            Timeline
          </button>
        </section>

        @if (activeTab === 'profile') {
          <section class="stats-grid">
            <article class="stat-card">
              <strong>{{ stats?.totalWatchEntries ?? 0 }}</strong>
              <span>Watch Entries</span>
            </article>
            <article class="stat-card">
              <strong>{{ stats?.watchedThisYear ?? 0 }}</strong>
              <span>Watched This Year</span>
            </article>
            <article class="stat-card">
              <strong>{{ stats?.totalMedia ?? totalElements | number }}</strong>
              <span>Total Media</span>
            </article>
            <article class="stat-card">
              <strong>{{ stats?.averageRating === null || stats?.averageRating === undefined ? 'NR' : (stats!.averageRating | number:'1.1-1') }}</strong>
              <span>Average Rating</span>
            </article>
          </section>

          <section class="watched-row-panel">
            <div class="section-heading">
              <div>
                <h2>Recently Consumed</h2>
                <p>Your recently watched films, shows, and games.</p>
              </div>
              <div class="section-actions">
                <a routerLink="/library/collection/consumed" class="secondary-link">All Consumed</a>
                <a routerLink="/library/collection/watched-films" class="secondary-link">Watched Films</a>
              </div>
            </div>

            @if (consumedOnPage.length > 0) {
              <div class="watched-row">
                @for (media of consumedOnPage; track media.id) {
                  <a [routerLink]="['/media', media.id]" class="mini-poster">
                    @if (getPosterPath(media)) {
                      <img [src]="getPosterUrl(getPosterPath(media)!)" [alt]="media.title + ' poster'">
                    } @else {
                      <span>{{ media.title }}</span>
                    }
                  </a>
                }
              </div>
            } @else {
              <p>No consumed media on this page yet.</p>
            }
          </section>
        }

        @if (activeTab === 'media') {
          <section class="panel media-filter-bar">
            <div>
              <h2>Media</h2>
              <p>Choose which sections to show.</p>
            </div>

            <div class="media-checks">
              <label><input type="checkbox" name="showFilms" [(ngModel)]="showFilms"> Films</label>
              <label><input type="checkbox" name="showShows" [(ngModel)]="showShows"> Shows</label>
              <label><input type="checkbox" name="showGames" [(ngModel)]="showGames"> Games</label>
              <label><input type="checkbox" name="showBooks" [(ngModel)]="showBooks"> Books</label>
              <label><input type="checkbox" name="showComics" [(ngModel)]="showComics"> Comics</label>
              <label><input type="checkbox" name="showAlbums" [(ngModel)]="showAlbums"> Albums</label>
            </div>
          </section>

          @if (mediaItems.length === 0) {
            <p class="panel">No media found.</p>
          }

          @if (showFilms) {
          <section class="media-section">
            <div class="section-heading">
              <a routerLink="/library/collection/watched-films"><h2>Films</h2></a>
            </div>
            @if (moviesOnPage.length > 0) {
              <div class="poster-grid">
                @for (media of moviesOnPage; track media.id) {
                  <a class="poster-card" [routerLink]="['/media', media.id]">
                    @if (getPosterPath(media)) {
                      <img [src]="getPosterUrl(getPosterPath(media)!)" [alt]="media.title + ' poster'">
                    } @else {
                      <span class="poster-placeholder"><span>{{ media.title }}</span></span>
                    }
                    <span class="poster-rating">Mine {{ media.rating ?? 'NR' }}</span>
                  </a>
                }
              </div>
            } @else {
              <p class="panel empty-section">No films here yet.</p>
            }
          </section>
          }

          @if (showShows) {
          <section class="media-section">
            <div class="section-heading">
              <h2>Shows</h2>
            </div>
            @if (showsOnPage.length > 0) {
              <div class="poster-grid">
                @for (media of showsOnPage; track media.id) {
                  <a class="poster-card" [routerLink]="['/media', media.id]">
                    @if (getPosterPath(media)) {
                      <img [src]="getPosterUrl(getPosterPath(media)!)" [alt]="media.title + ' poster'">
                    } @else {
                      <span class="poster-placeholder"><span>{{ media.title }}</span></span>
                    }
                    <span class="poster-rating">Mine {{ media.rating ?? 'NR' }}</span>
                  </a>
                }
              </div>
            } @else {
              <p class="panel empty-section">No shows here yet.</p>
            }
          </section>
          }

          @if (showGames) {
          <section class="media-section">
            <div class="section-heading">
              <h2>Video Games</h2>
            </div>
            @if (gamesOnPage.length > 0) {
              <div class="poster-grid">
                @for (media of gamesOnPage; track media.id) {
                  <a class="poster-card" [routerLink]="['/media', media.id]">
                    <span class="poster-placeholder"><span>{{ media.title }}</span></span>
                    <span class="poster-rating">Mine {{ media.rating ?? 'NR' }}</span>
                  </a>
                }
              </div>
            } @else {
              <p class="panel empty-section">No games here yet.</p>
            }
          </section>
          }

          @if (showBooks) {
            <section class="media-section">
              <div class="section-heading">
                <h2>Books</h2>
              </div>
              @if (booksOnPage.length > 0) {
                <div class="poster-grid">
                  @for (media of booksOnPage; track media.id) {
                    <a class="poster-card" [routerLink]="['/media', media.id]">
                      <span class="poster-placeholder"><span>{{ media.title }}</span></span>
                      <span class="poster-rating">Mine {{ media.rating ?? 'NR' }}</span>
                    </a>
                  }
                </div>
              } @else {
                <p class="panel empty-section">No books here yet.</p>
              }
            </section>
          }

          @if (showComics) {
            <section class="media-section">
              <div class="section-heading">
                <h2>Comics</h2>
              </div>
              @if (comicsOnPage.length > 0) {
                <div class="poster-grid">
                  @for (media of comicsOnPage; track media.id) {
                    <a class="poster-card" [routerLink]="['/media', media.id]">
                      <span class="poster-placeholder"><span>{{ media.title }}</span></span>
                      <span class="poster-rating">Mine {{ media.rating ?? 'NR' }}</span>
                    </a>
                  }
                </div>
              } @else {
                <p class="panel empty-section">No comics here yet.</p>
              }
            </section>
          }

          @if (showAlbums) {
            <section class="media-section">
              <div class="section-heading">
                <h2>Albums</h2>
              </div>
              @if (albumsOnPage.length > 0) {
                <div class="poster-grid">
                  @for (media of albumsOnPage; track media.id) {
                    <a class="poster-card" [routerLink]="['/media', media.id]">
                      <span class="poster-placeholder"><span>{{ media.title }}</span></span>
                      <span class="poster-rating">Mine {{ media.rating ?? 'NR' }}</span>
                    </a>
                  }
                </div>
              } @else {
                <p class="panel empty-section">No albums here yet.</p>
              }
            </section>
          }

          <form class="panel form-grid" (ngSubmit)="saveMedia()">
            <h2>{{ editingMediaId ? 'Edit Media' : 'Add Media' }}</h2>

            <label>
              Title
              <input name="title" [(ngModel)]="mediaForm.title" required>
            </label>

            <label>
              Rating
              <input name="rating" type="number" min="0" max="10" step="0.1" [(ngModel)]="mediaForm.rating" required>
            </label>

            <label>
              Type
              <select name="mediaType" [(ngModel)]="mediaForm.mediaType">
                <option value="FILM">Film</option>
                <option value="SHOW">Show</option>
                <option value="GAME">Game</option>
                <option value="BOOK">Book</option>
                <option value="COMIC">Comic</option>
                <option value="ALBUM">Album</option>
              </select>
            </label>

            <label class="checkbox-row">
              <input name="completed" type="checkbox" [(ngModel)]="mediaForm.completed">
              Watched
            </label>

            <div class="button-row">
              <button type="submit">{{ editingMediaId ? 'Update' : 'Add' }}</button>
              @if (editingMediaId) {
                <button type="button" class="secondary" (click)="resetForm()">Cancel</button>
              }
            </div>
          </form>
        }

        @if (activeTab === 'timeline') {
          <section class="timeline-panel">
          <div class="section-heading">
            <a routerLink="/library/timeline"><h2>Timeline</h2></a>
            <span>{{ timelineItems.length }} entries</span>
          </div>

          @if (timelineItems.length > 0) {
            <div class="timeline-preview">
              @for (group of timelinePreviewGroups; track group.label) {
                <section class="timeline-month">
                  <h3>{{ group.label }}</h3>
                  <ol>
                    @for (item of group.items; track item.media.id + '-' + item.date) {
                      <li>
                        <span class="timeline-date">{{ item.date | date:'MMM d' }}</span>
                        <a [routerLink]="['/media', item.media.id]">{{ item.media.title }}</a>
                        <span>{{ displayMediaType(item.media.mediaType) }} - {{ item.media.rating ?? 'NR' }}</span>
                      </li>
                    }
                  </ol>
                </section>
              }
            </div>
            <a routerLink="/library/timeline" class="show-more-link">Show More</a>
          } @else {
            <p>No watched dates on this page yet.</p>
          }
          </section>
        }
      }
    </section>
  `,
  styles: [`
    .library-page {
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

    .header-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 0.6rem;
    }

    .count-badge {
      border: 1px solid #3f3f46;
      border-radius: 999px;
      padding: 0.35rem 0.7rem;
      color: #e4e4e7;
      font-weight: 800;
      background: #27272a;
    }

    .form-grid,
    .library-tabs,
    .media-filter-bar {
      display: grid;
      gap: 1rem;
    }

    .form-grid {
      grid-template-columns: repeat(4, 1fr);
      align-items: end;
    }

    .form-grid h2 {
      grid-column: 1 / -1;
      margin-bottom: 0;
    }

    .library-tabs {
      display: flex;
      flex-wrap: wrap;
      border: 1px solid #27272a;
      border-radius: 8px;
      padding: 0.45rem;
      background: #18181b;
    }

    .library-tabs button {
      flex: 1;
      min-width: 130px;
    }

    .library-tabs .active {
      color: #111111;
      background: #d4d4d8;
    }

    .media-filter-bar {
      grid-template-columns: minmax(180px, 1fr) auto;
      align-items: center;
    }

    .media-filter-bar h2,
    .media-filter-bar p {
      margin-bottom: 0;
    }

    .media-filter-bar p {
      color: #a1a1aa;
    }

    .media-checks {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      justify-content: flex-end;
    }

    .media-checks label {
      display: flex;
      align-items: center;
      gap: 0.35rem;
      border: 1px solid #3f3f46;
      border-radius: 999px;
      padding: 0.45rem 0.65rem;
      color: #e4e4e7;
      font-weight: 800;
      background: #27272a;
    }

    .media-checks input {
      width: auto;
    }

    .checkbox-row,
    .button-row,
    .pagination {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .checkbox-row {
      padding-bottom: 0.55rem;
    }

    .checkbox-row input {
      width: auto;
    }

    .pagination span {
      color: #d4d4d8;
      font-weight: 700;
      white-space: nowrap;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 1rem;
    }

    .stat-card,
    .watched-row-panel,
    .timeline-panel {
      border: 1px solid #27272a;
      border-radius: 8px;
      background: #18181b;
      box-shadow: 0 12px 28px rgb(0 0 0 / 18%);
    }

    .stat-card {
      display: grid;
      gap: 0.25rem;
      min-height: 92px;
      padding: 1rem;
      background:
        linear-gradient(135deg, rgb(161 161 170 / 10%), transparent),
        #18181b;
    }

    .stat-card strong {
      font-size: 1.8rem;
      color: #f8fafc;
      line-height: 1;
    }

    .stat-card span,
    .watched-row-panel p {
      color: #a1a1aa;
    }

    .poster-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 1.1rem;
    }

    .media-section {
      display: grid;
      gap: 0.75rem;
    }

    .section-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .section-heading h2,
    .section-heading p {
      margin-bottom: 0;
    }

    .section-heading span,
    .section-heading p {
      color: #a1a1aa;
    }

    .empty-section {
      min-height: 120px;
      display: grid;
      place-items: center;
      color: #a1a1aa;
    }

    .poster-card {
      display: grid;
      gap: 0.45rem;
      padding: 0;
      color: #e5e7eb;
      text-align: left;
      background: transparent;
      text-decoration: none;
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
      background: linear-gradient(145deg, #27272a, #111111);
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
      padding: 0.75rem;
      color: #e5e7eb;
      font-weight: 800;
      text-align: center;
      overflow-wrap: anywhere;
    }

    .poster-rating {
      justify-self: center;
      color: #d4d4d8;
      font-weight: 800;
      font-size: 0.95rem;
    }

    .watched-row-panel h2,
    .watched-row-panel p,
    .timeline-panel h2,
    .timeline-panel h3,
    .timeline-panel p {
      margin-bottom: 0;
    }

    .watched-row-panel {
      display: grid;
      gap: 1rem;
      padding: 1rem;
    }

    .section-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .secondary-link {
      border-radius: 6px;
      padding: 0.55rem 0.75rem;
      color: #e5e7eb;
      font-weight: 800;
      text-decoration: none;
      background: #18181b;
    }

    .watched-row {
      display: flex;
      gap: 0.85rem;
      overflow-x: auto;
      padding-bottom: 0.25rem;
    }

    .mini-poster {
      flex: 0 0 82px;
      color: #e5e7eb;
      text-decoration: none;
    }

    .mini-poster img,
    .mini-poster span {
      display: grid;
      place-items: center;
      width: 82px;
      aspect-ratio: 2 / 3;
      border: 1px solid #27272a;
      border-radius: 8px;
      object-fit: cover;
      padding: 0.35rem;
      font-size: 0.75rem;
      font-weight: 800;
      text-align: center;
      background: #111111;
      overflow: hidden;
    }

    .timeline-panel {
      display: grid;
      gap: 1rem;
      padding: 1rem;
      min-height: 220px;
    }

    .timeline-preview {
      display: grid;
      gap: 1rem;
      max-height: 340px;
      overflow-y: auto;
      padding-right: 0.25rem;
    }

    .timeline-month {
      display: grid;
      gap: 0.75rem;
    }

    .timeline-month h3 {
      color: #e4e4e7;
      font-size: 1rem;
    }

    .timeline-panel ol {
      display: grid;
      gap: 0.75rem;
      margin: 0;
      padding-left: 0;
      list-style: none;
    }

    .timeline-panel li {
      display: grid;
      grid-template-columns: 76px minmax(140px, 1fr) auto;
      gap: 0.2rem;
      border-left: 2px solid #3f3f46;
      padding-left: 0.75rem;
    }

    .timeline-date {
      color: #a1a1aa;
      font-size: 0.9rem;
    }

    .show-more-link {
      justify-self: start;
      border-radius: 6px;
      padding: 0.55rem 0.75rem;
      color: #111111;
      font-weight: 800;
      text-decoration: none;
      background: #d4d4d8;
    }

    @media (max-width: 850px) {
      .page-header,
      .form-grid,
      .media-filter-bar,
      .stats-grid,
      .watched-row-panel {
        grid-template-columns: 1fr;
      }

      .page-header {
        display: grid;
      }

      .timeline-panel li {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class MediaListPage {
  private mediaService = inject(MediaService);
  private authService = inject(AuthService);
  private router = inject(Router);

  mediaItems: Media[] = [];
  watchEntries: WatchEntry[] = [];
  stats: UserStats | null = null;
  loading = false;
  errorMessage = '';
  mediaJump = '';
  activeTab: 'profile' | 'media' | 'timeline' = 'profile';
  showFilms = true;
  showShows = true;
  showGames = true;
  showBooks = false;
  showComics = false;
  showAlbums = false;

  page = 0;
  size = 100;
  totalPages = 0;
  totalElements = 0;

  titleFilter = '';
  mediaTypeFilter: MediaType | '' = '';
  completedFilter: boolean | '' = '';
  quickView: 'all' | 'toWatch' | 'watched' = 'all';
  sortBy = 'updatedAt';
  direction: 'asc' | 'desc' = 'desc';

  editingMediaId: number | null = null;
  mediaForm: MediaRequest = this.emptyForm();

  ngOnInit(): void {
    this.loadStats();
    this.loadMedia();
  }

  get moviesOnPage(): Media[] {
    return this.mediaItems.filter((media) => media.mediaType === 'FILM');
  }

  get showsOnPage(): Media[] {
    return this.mediaItems.filter((media) => media.mediaType === 'SHOW');
  }

  get gamesOnPage(): Media[] {
    return this.mediaItems.filter((media) => media.mediaType === 'GAME');
  }

  get booksOnPage(): Media[] {
    return this.mediaItems.filter((media) => media.mediaType === 'BOOK');
  }

  get comicsOnPage(): Media[] {
    return this.mediaItems.filter((media) => media.mediaType === 'COMIC');
  }

  get albumsOnPage(): Media[] {
    return this.mediaItems.filter((media) => media.mediaType === 'ALBUM');
  }

  get consumedOnPage(): Media[] {
    return this.mediaItems.filter((media) => media.completed);
  }

  get timelineItems(): Array<{ media: Media; date: string }> {
    return this.watchEntries
      .map((entry) => ({
        media: this.mediaItems.find((media) => media.id === entry.mediaId),
        date: entry.watchedDate
      }))
      .filter((item): item is { media: Media; date: string } => item.media !== undefined)
      .sort((first, second) => second.date.localeCompare(first.date));
  }

  get timelinePreviewGroups(): Array<{ label: string; items: Array<{ media: Media; date: string }> }> {
    const groups = new Map<string, Array<{ media: Media; date: string }>>();

    for (const item of this.timelineItems.slice(0, 8)) {
      const date = new Date(`${item.date}T00:00:00`);
      const label = date.toLocaleString('default', { month: 'long', year: 'numeric' });

      if (!groups.has(label)) {
        groups.set(label, []);
      }

      groups.get(label)!.push(item);
    }

    return Array.from(groups.entries()).map(([label, items]) => ({ label, items }));
  }

  loadMedia(): void {
    this.loading = true;
    this.errorMessage = '';

    this.mediaService
      .getMediaAdvanced(
        this.page,
        this.size,
        this.titleFilter,
        this.mediaTypeFilter,
        this.completedFilter,
        this.sortBy,
        this.direction
      )
      .subscribe({
        next: (response) => {
          this.loading = false;

          if (response.success) {
            this.mediaItems = response.data.data;
            this.page = response.data.page;
            this.totalPages = response.data.totalPages;
            this.totalElements = response.data.totalElements;
            this.loadWatchEntries();
            return;
          }

          this.errorMessage = response.message ?? 'Could not load media.';
        },
        error: (error) => {
          this.loading = false;
          this.errorMessage = this.getErrorMessage(error, 'Could not load media.');
        }
      });
  }

  saveMedia(): void {
    const request = {
      ...this.mediaForm,
      rating: this.mediaForm.rating === null ? null : Number(this.mediaForm.rating)
    };

    const saveRequest = this.editingMediaId
      ? this.mediaService.updateMedia(this.editingMediaId, request)
      : this.mediaService.createMedia(request);

    saveRequest.subscribe({
      next: (response) => {
    if (response.success) {
          this.resetForm();
          this.loadMedia();
          return;
        }

        this.errorMessage = response.message ?? 'Could not save media.';
      },
      error: (error) => {
        this.errorMessage = this.getErrorMessage(error, 'Could not save media.');
      }
    });
  }

  startEdit(media: Media): void {
    this.editingMediaId = media.id;
    this.mediaForm = {
      title: media.title,
      rating: media.rating,
      mediaType: media.mediaType,
      completed: media.completed
    };
  }

  deleteMedia(media: Media): void {
    this.mediaService.deleteMedia(media.id).subscribe({
      next: () => {
        this.loadMedia();
      },
      error: (error) => {
        this.errorMessage = this.getErrorMessage(error, 'Could not delete media.');
      }
    });
  }

  toggleCompleted(media: Media): void {
    const completed = !media.completed;

    this.mediaService.patchMedia(media.id, { completed }).subscribe({
      next: () => {
        this.loadMedia();
      },
      error: (error) => {
        this.errorMessage = this.getErrorMessage(error, 'Could not update media.');
      }
    });
  }

  resetAndLoad(): void {
    this.page = 0;
    this.loadMedia();
  }

  setQuickView(quickView: 'all' | 'toWatch' | 'watched'): void {
    this.quickView = quickView;
    this.completedFilter = quickView === 'all' ? '' : quickView === 'watched';
    this.resetAndLoad();
  }

  previousPage(): void {
    if (this.page > 0) {
      this.page--;
      this.loadMedia();
    }
  }

  nextPage(): void {
    if (this.page + 1 < this.totalPages) {
      this.page++;
      this.loadMedia();
    }
  }

  openMediaPage(): void {
    if (!this.mediaJump) {
      return;
    }

    const target = this.mediaJump;
    this.mediaJump = '';
    this.router.navigateByUrl(target);
  }

  resetForm(): void {
    this.editingMediaId = null;
    this.mediaForm = this.emptyForm();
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

  private emptyForm(): MediaRequest {
    return {
      title: '',
      rating: 0,
      mediaType: 'FILM',
      completed: false
    };
  }

  private loadStats(): void {
    this.authService.getStats().subscribe({
      next: (response) => {
        if (response.success) {
          this.stats = response.data;
        }
      },
      error: (error) => {
        this.errorMessage = this.getErrorMessage(error, 'Could not load profile statistics.');
      }
    });
  }

  private loadWatchEntries(): void {
    if (this.mediaItems.length === 0) {
      this.watchEntries = [];
      return;
    }

    forkJoin(
      this.mediaItems.map((media) =>
        this.mediaService.getWatchEntries(media.id).pipe(catchError(() => of(null)))
      )
    ).subscribe((responses) => {
      this.watchEntries = responses
        .flatMap((response) => response?.success ? response.data : [])
        .sort((first, second) =>
          second.watchedDate.localeCompare(first.watchedDate) ||
          second.createdAt.localeCompare(first.createdAt)
        );
    });
  }

  private getErrorMessage(error: { status?: number; error?: { message?: string } }, fallback: string): string {
    if (error.status === 401 || error.status === 403) {
      return 'Please log in again.';
    }

    return error.error?.message ?? fallback;
  }
}
