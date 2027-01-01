import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Media } from '../models/media.model';

@Component({
  selector: 'app-media-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <article class="media-card">
      <div>
        <h3>{{ media.title }}</h3>
        <p>{{ displayMediaType(media.mediaType) }} - {{ media.rating ?? 'No rating' }}</p>
        <p>{{ media.completed ? 'Completed' : 'Not completed' }}</p>
      </div>

      <div class="actions">
        <button type="button" class="secondary" (click)="toggleCompleted.emit(media)">
          {{ media.completed ? 'Mark Open' : 'Mark Done' }}
        </button>
        <button type="button" class="secondary" (click)="edit.emit(media)">Edit</button>
        <button type="button" class="danger" (click)="delete.emit(media)">Delete</button>
      </div>
    </article>
  `,
  styles: [`
    .media-card {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      border: 1px solid #e5e7eb;
      border-radius: 8px;
      padding: 1rem;
      background: #18181b;
      border-color: #27272a;
    }

    h3,
    p {
      margin: 0 0 0.35rem;
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      align-content: start;
      justify-content: flex-end;
      gap: 0.5rem;
      min-width: 230px;
    }

    @media (max-width: 650px) {
      .media-card {
        display: grid;
      }

      .actions {
        justify-content: start;
        min-width: 0;
      }
    }
  `]
})
export class MediaCardComponent {
  @Input({ required: true }) media!: Media;
  @Output() edit = new EventEmitter<Media>();
  @Output() delete = new EventEmitter<Media>();
  @Output() toggleCompleted = new EventEmitter<Media>();

  displayMediaType(mediaType: Media['mediaType']): string {
    if (mediaType === 'FILM') {
      return 'Film';
    }

    return mediaType.charAt(0) + mediaType.slice(1).toLowerCase();
  }
}
