import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MediaType } from '../models/media.model';
import { WatchEntry } from '../models/watch-entry.model';
import { MediaService } from '../services/media.service';

interface TimelineMonthGroup {
  month: string;
  items: WatchEntry[];
}

interface TimelineYearGroup {
  year: string;
  months: TimelineMonthGroup[];
}

@Component({
  selector: 'app-timeline-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="page timeline-page">
      <a routerLink="/library" class="back-link">Back to Library</a>

      <div class="page-header">
        <div>
          <h1>Timeline</h1>
          <p>Your watched history, grouped by year and month.</p>
        </div>
        <span class="count-badge">{{ timelineItems.length }} entries</span>
      </div>

      @if (errorMessage) {
        <p class="error">{{ errorMessage }}</p>
      }

      @if (loading) {
        <p class="panel">Loading timeline...</p>
      } @else if (timelineGroups.length === 0) {
        <p class="panel">No watched dates yet.</p>
      } @else {
        <div class="year-stack">
          @for (yearGroup of timelineGroups; track yearGroup.year) {
            <section class="year-group">
              <h2>{{ yearGroup.year }}</h2>

              @for (monthGroup of yearGroup.months; track monthGroup.month) {
                <section class="month-group">
                  <h3>{{ monthGroup.month }}</h3>

                  <ol>
                    @for (item of monthGroup.items; track item.id) {
                      <li>
                        <span class="timeline-date">{{ item.watchedDate | date:'MMM d' }}</span>
                        <a [routerLink]="['/media', item.mediaId]">{{ item.mediaTitle }}</a>
                        <span>{{ displayMediaType(item.mediaType) }} - {{ item.rating ?? 'NR' }} @if (item.rewatch) { - Rewatch }</span>
                      </li>
                    }
                  </ol>
                </section>
              }
            </section>
          }
        </div>
      }
    </section>
  `,
  styles: [`
    .timeline-page {
      display: grid;
      gap: 1rem;
    }

    .back-link {
      width: fit-content;
      font-weight: 800;
      text-decoration: none;
    }

    .page-header {
      display: flex;
      align-items: end;
      justify-content: space-between;
      gap: 1rem;
    }

    h1,
    h2,
    h3,
    p {
      margin: 0;
    }

    .page-header p {
      color: #a1a1aa;
    }

    .count-badge {
      border: 1px solid #3f3f46;
      border-radius: 999px;
      padding: 0.35rem 0.7rem;
      color: #e4e4e7;
      font-weight: 800;
      background: #27272a;
      white-space: nowrap;
    }

    .year-stack {
      display: grid;
      gap: 1rem;
    }

    .year-group {
      display: grid;
      gap: 1rem;
      border: 1px solid #27272a;
      border-radius: 8px;
      padding: 1rem;
      background: #18181b;
    }

    .year-group h2 {
      font-size: 1.8rem;
    }

    .month-group {
      display: grid;
      gap: 0.75rem;
      border-left: 2px solid #3f3f46;
      padding-left: 1rem;
    }

    .month-group h3 {
      color: #e4e4e7;
    }

    ol {
      display: grid;
      gap: 0.75rem;
      margin: 0;
      padding-left: 0;
      list-style: none;
    }

    li {
      display: grid;
      grid-template-columns: 88px minmax(160px, 1fr) auto;
      gap: 0.75rem;
      align-items: center;
      border: 1px solid #27272a;
      border-radius: 8px;
      padding: 0.75rem;
      background: rgb(9 9 11 / 45%);
    }

    .timeline-date,
    li span:last-child {
      color: #a1a1aa;
      font-size: 0.92rem;
    }

    @media (max-width: 700px) {
      .page-header,
      li {
        grid-template-columns: 1fr;
      }

      .page-header {
        display: grid;
      }
    }
  `]
})
export class TimelinePage {
  private mediaService = inject(MediaService);

  timelineItems: WatchEntry[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.loadTimeline();
  }

  get timelineGroups(): TimelineYearGroup[] {
    const groups = new Map<string, Map<string, WatchEntry[]>>();

    for (const item of this.timelineItems) {
      const date = new Date(`${item.watchedDate}T00:00:00`);
      const year = String(date.getFullYear());
      const month = date.toLocaleString('default', { month: 'long' });

      if (!groups.has(year)) {
        groups.set(year, new Map<string, WatchEntry[]>());
      }

      const yearGroup = groups.get(year)!;

      if (!yearGroup.has(month)) {
        yearGroup.set(month, []);
      }

      yearGroup.get(month)!.push(item);
    }

    return Array.from(groups.entries()).map(([year, months]) => ({
      year,
      months: Array.from(months.entries()).map(([month, items]) => ({ month, items }))
    }));
  }

  loadTimeline(): void {
    this.loading = true;
    this.errorMessage = '';

    this.mediaService.getMediaAdvanced(0, 500, '', '', '', 'updatedAt', 'desc').subscribe({
      next: (response) => {
        if (!response.success) {
          this.loading = false;
          this.errorMessage = response.message ?? 'Could not load timeline.';
          return;
        }

        const mediaItems = response.data.data;

        if (mediaItems.length === 0) {
          this.loading = false;
          this.timelineItems = [];
          return;
        }

        forkJoin(
          mediaItems.map((media) =>
            this.mediaService.getWatchEntries(media.id).pipe(catchError(() => of(null)))
          )
        ).subscribe((entryResponses) => {
          this.timelineItems = entryResponses
            .flatMap((entryResponse) => entryResponse?.success ? entryResponse.data : [])
            .sort((first, second) =>
              second.watchedDate.localeCompare(first.watchedDate) ||
              second.createdAt.localeCompare(first.createdAt)
            );
          this.loading = false;
        });
      },
      error: (error) => {
        this.loading = false;
        this.errorMessage = error.error?.message ?? 'Could not load timeline.';
      }
    });
  }

  displayMediaType(mediaType: MediaType): string {
    if (mediaType === 'FILM') {
      return 'Film';
    }

    return mediaType.charAt(0) + mediaType.slice(1).toLowerCase();
  }
}
