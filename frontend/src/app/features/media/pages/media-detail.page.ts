import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Media, MediaRequest, MediaType } from '../models/media.model';
import { WatchEntry, WatchEntryRequest } from '../models/watch-entry.model';
import { MediaService } from '../services/media.service';

@Component({
  selector: 'app-media-detail-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="page detail-page">
      <a routerLink="/library" class="back-link">Back to Library</a>

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }

      @if (successMessage) {
        <p class="success">{{ successMessage }}</p>
      }

      @if (loading) {
        <p class="panel">Loading title...</p>
      } @else if (media) {
        <article class="hero-panel">
          @if (getPosterPath(media)) {
            <img class="poster" [src]="getPosterUrl(getPosterPath(media)!)" [alt]="media.title + ' poster'">
          } @else {
            <div class="poster poster-placeholder">{{ media.title }}</div>
          }

          <div class="details">
            <p class="eyebrow">{{ displayMediaType(media.mediaType) }}</p>
            <h1>{{ media.title }}</h1>
            <p class="muted">Added {{ media.createdAt | date:'mediumDate' }} - Updated {{ media.updatedAt | date:'mediumDate' }}</p>
            @if (media.releaseDate || media.genres) {
              <p class="muted">{{ media.releaseDate | date:'mediumDate' }} @if (media.genres) { - {{ media.genres }} }</p>
            }
            @if (media.overview) {
              <p class="overview">{{ media.overview }}</p>
            }

            <div class="score-row">
              <span class="score-card">
                <strong>{{ media.rating ?? 'NR' }}</strong>
                My Rating
              </span>
              <span class="score-card">
                <strong>{{ media.completed ? 'Yes' : 'No' }}</strong>
                Watched
              </span>
            </div>

            @if (media.completed) {
              <p class="muted">Latest watch: {{ reviewEntries.length > 0 ? (reviewEntries[0].watchedDate | date:'mediumDate') : 'No watch entry yet' }}</p>
            }

            <div class="actions">
              <button type="button" (click)="toggleCompleted()">
                {{ media.completed ? 'Mark Unwatched' : 'Mark Watched' }}
              </button>
              <button type="button" class="danger" (click)="deleteMedia()">Delete</button>
            </div>
          </div>
        </article>

        <section class="panel edit-panel">
          <h2>Edit</h2>
          <form class="edit-form" (ngSubmit)="updateMedia()">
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

            <button type="submit">Save Changes</button>
          </form>
        </section>

        <section class="panel review-panel">
          <div>
            <h2>Review Log</h2>
            <p class="muted">Reviews, ratings, dates, and rewatches are saved to your account.</p>
          </div>

          <form class="review-form" (ngSubmit)="addReviewEntry()">
            <label>
              Watched Date
              <input name="newReviewDate" type="date" [(ngModel)]="newReviewDate" required>
            </label>

            <label>
              Score
              <input name="newReviewScore" type="number" min="0" max="10" step="0.1" [(ngModel)]="newReviewScore" placeholder="Optional">
            </label>

            <label class="checkbox-row">
              <input name="newReviewRewatch" type="checkbox" [(ngModel)]="newReviewRewatch">
              Rewatch
            </label>

            <label class="review-text">
              Review
              <textarea name="newReviewText" rows="6" [(ngModel)]="newReviewText" placeholder="Write what you thought this time..."></textarea>
            </label>

            <div class="review-actions">
              <button type="submit">{{ editingEntryId ? 'Update Entry' : 'Add Review Entry' }}</button>
              @if (editingEntryId) {
                <button type="button" class="secondary" (click)="cancelEntryEdit()">Cancel</button>
              }
            </div>
          </form>

          @if (loadingEntries) {
            <p class="muted">Loading review history...</p>
          }

          <div class="review-list">
            @for (entry of reviewEntries; track entry.id) {
              <article class="review-entry">
                <div class="review-meta">
                  <strong>{{ entry.watchedDate | date:'mediumDate' }}</strong>
                  @if (entry.rating !== null) {
                    <span>{{ entry.rating }}/10</span>
                  }
                  @if (entry.rewatch) {
                    <span>Rewatch</span>
                  }
                </div>
                <p>{{ entry.reviewText || 'No written review.' }}</p>
                <div class="entry-actions">
                  <button type="button" class="secondary" (click)="editReviewEntry(entry)">Edit</button>
                  <button type="button" class="danger" (click)="deleteReviewEntry(entry)">Delete</button>
                </div>
              </article>
            } @empty {
              <p class="muted">No review entries yet.</p>
            }
          </div>
        </section>
      }
    </section>
  `,
  styles: [`
    .detail-page {
      display: grid;
      gap: 1rem;
    }

    .back-link {
      width: fit-content;
      font-weight: 800;
      text-decoration: none;
    }

    .hero-panel {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 1.5rem;
      border: 1px solid #27272a;
      border-radius: 10px;
      padding: 1.25rem;
      background: #18181b;
      box-shadow: 0 20px 45px rgb(0 0 0 / 24%);
    }

    .poster {
      width: 100%;
      aspect-ratio: 2 / 3;
      border-radius: 8px;
      object-fit: cover;
      background: #18181b;
    }

    .poster-placeholder {
      display: grid;
      place-items: center;
      padding: 1rem;
      font-size: 1.4rem;
      font-weight: 900;
      text-align: center;
      overflow-wrap: anywhere;
    }

    .hero-panel,
    .edit-panel,
    .review-panel {
      background:
        linear-gradient(135deg, rgb(161 161 170 / 10%), transparent 42%),
        #18181b;
    }

    .details,
    .review-panel {
      display: grid;
      gap: 1rem;
      align-content: start;
    }

    h1,
    h2,
    p {
      margin: 0;
    }

    h1 {
      font-size: 2.3rem;
    }

    .eyebrow,
    .muted {
      color: #a1a1aa;
    }

    .overview {
      max-width: 760px;
      color: #e4e4e7;
      line-height: 1.6;
    }

    .score-row,
    .actions,
    .edit-form {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: end;
    }

    .score-card {
      display: grid;
      min-width: 110px;
      border: 1px solid #3f3f46;
      border-radius: 8px;
      padding: 0.7rem;
      color: #e4e4e7;
      background: #27272a;
    }

    .score-card strong {
      font-size: 1.5rem;
      color: #f8fafc;
      line-height: 1;
    }

    .edit-panel {
      display: grid;
      gap: 1rem;
    }

    .edit-form label {
      min-width: 160px;
      flex: 1;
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

    textarea {
      resize: vertical;
    }

    .review-form {
      display: grid;
      grid-template-columns: 1fr 140px auto auto;
      gap: 0.75rem;
      align-items: end;
    }

    .review-text {
      grid-column: 1 / -1;
    }

    .review-list {
      display: grid;
      gap: 0.75rem;
    }

    .review-actions,
    .entry-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .entry-actions {
      justify-content: flex-end;
    }

    .review-entry {
      display: grid;
      gap: 0.5rem;
      border: 1px solid #27272a;
      border-radius: 8px;
      padding: 0.9rem;
      background: rgb(9 9 11 / 45%);
    }

    .review-entry p {
      color: #d4d4d8;
      line-height: 1.55;
    }

    .review-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      align-items: center;
    }

    .review-meta span {
      border-radius: 999px;
      padding: 0.25rem 0.55rem;
      color: #e4e4e7;
      font-size: 0.85rem;
      font-weight: 800;
      background: #27272a;
    }

    @media (max-width: 800px) {
      .hero-panel {
        grid-template-columns: 1fr;
      }

      .review-form {
        grid-template-columns: 1fr;
      }

      h1 {
        font-size: 1.8rem;
      }
    }
  `]
})
export class MediaDetailPage {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private mediaService = inject(MediaService);

  media: Media | null = null;
  mediaForm: MediaRequest = this.emptyForm();
  loading = false;
  errorMessage = '';
  successMessage = '';
  reviewEntries: WatchEntry[] = [];
  loadingEntries = false;
  editingEntryId: number | null = null;
  newReviewDate = this.getToday();
  newReviewScore: number | null = null;
  newReviewText = '';
  newReviewRewatch = false;

  ngOnInit(): void {
    this.loadMedia();
  }

  loadMedia(): void {
    const mediaId = Number(this.route.snapshot.paramMap.get('id'));

    if (!mediaId) {
      this.errorMessage = 'Invalid media id.';
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.mediaService.getMediaById(mediaId).subscribe({
      next: (response) => {
        this.loading = false;

        if (!response.success) {
          this.errorMessage = response.message ?? 'Could not load title.';
          return;
        }

        this.media = response.data;
        this.mediaForm = {
          title: response.data.title,
          rating: response.data.rating,
          mediaType: response.data.mediaType,
          completed: response.data.completed,
          posterPath: response.data.posterPath,
          overview: response.data.overview,
          releaseDate: response.data.releaseDate,
          genres: response.data.genres,
          externalId: response.data.externalId,
          externalSource: response.data.externalSource
        };
        this.newReviewScore = response.data.rating;
        this.loadWatchEntries();
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Could not load title.';
      }
    });
  }

  updateMedia(): void {
    if (!this.media) {
      return;
    }

    const request = {
      ...this.mediaForm,
      rating: this.mediaForm.rating === null ? null : Number(this.mediaForm.rating)
    };

    this.mediaService.updateMedia(this.media.id, request).subscribe({
      next: (response) => {
        if (!response.success) {
          this.errorMessage = response.message ?? 'Could not save changes.';
          return;
        }

        this.media = response.data;
        this.successMessage = 'Saved changes.';
      },
      error: (error) => {
        this.errorMessage = error.error?.message ?? 'Could not save changes.';
      }
    });
  }

  toggleCompleted(): void {
    if (!this.media) {
      return;
    }

    const completed = !this.media.completed;

    this.mediaService.patchMedia(this.media.id, { completed }).subscribe({
      next: (response) => {
        this.media = response.data;
        this.mediaForm.completed = response.data.completed;
      },
      error: (error) => {
        this.errorMessage = error.error?.message ?? 'Could not update watched status.';
      }
    });
  }

  deleteMedia(): void {
    if (!this.media) {
      return;
    }

    this.mediaService.deleteMedia(this.media.id).subscribe({
      next: () => this.router.navigate(['/library']),
      error: (error) => {
        this.errorMessage = error.error?.message ?? 'Could not delete title.';
      }
    });
  }

  addReviewEntry(): void {
    if (!this.media) {
      return;
    }

    const request: WatchEntryRequest = {
      watchedDate: this.newReviewDate || this.getToday(),
      rating: this.newReviewScore === null ? null : Number(this.newReviewScore),
      reviewText: this.newReviewText.trim(),
      rewatch: this.newReviewRewatch
    };

    const saveRequest = this.editingEntryId
      ? this.mediaService.updateWatchEntry(this.media.id, this.editingEntryId, request)
      : this.mediaService.createWatchEntry(this.media.id, request);
    const wasEditing = this.editingEntryId !== null;

    saveRequest.subscribe({
      next: (response) => {
        if (!response.success) {
          this.errorMessage = response.message ?? 'Could not save review entry.';
          return;
        }

        this.resetEntryForm();
        this.successMessage = wasEditing ? 'Review entry updated.' : 'Review entry saved.';
        this.loadWatchEntries();
      },
      error: (error) => {
        this.errorMessage = error.error?.message ?? 'Could not save review entry.';
      }
    });
  }

  editReviewEntry(entry: WatchEntry): void {
    this.editingEntryId = entry.id;
    this.newReviewDate = entry.watchedDate;
    this.newReviewScore = entry.rating;
    this.newReviewText = entry.reviewText ?? '';
    this.newReviewRewatch = entry.rewatch;
  }

  cancelEntryEdit(): void {
    this.resetEntryForm();
  }

  deleteReviewEntry(entry: WatchEntry): void {
    if (!this.media) {
      return;
    }

    this.mediaService.deleteWatchEntry(this.media.id, entry.id).subscribe({
      next: () => {
        this.successMessage = 'Review entry deleted.';
        this.loadWatchEntries();
      },
      error: (error) => {
        this.errorMessage = error.error?.message ?? 'Could not delete review entry.';
      }
    });
  }

  private loadWatchEntries(): void {
    if (!this.media) {
      return;
    }

    this.loadingEntries = true;
    this.mediaService.getWatchEntries(this.media.id).subscribe({
      next: (response) => {
        this.loadingEntries = false;
        this.reviewEntries = response.success ? response.data : [];
        this.newReviewDate = this.getToday();
      },
      error: (error) => {
        this.loadingEntries = false;
        this.errorMessage = error.error?.message ?? 'Could not load review history.';
      }
    });
  }

  private resetEntryForm(): void {
    this.editingEntryId = null;
    this.newReviewDate = this.getToday();
    this.newReviewScore = null;
    this.newReviewText = '';
    this.newReviewRewatch = false;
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

  private getToday(): string {
    return new Date().toISOString().slice(0, 10);
  }
}
