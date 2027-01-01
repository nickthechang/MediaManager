import { MediaType } from './media.model';

export interface WatchEntryRequest {
  watchedDate: string | null;
  rating: number | null;
  reviewText: string;
  rewatch: boolean;
}

export interface WatchEntry {
  id: number;
  mediaId: number;
  mediaTitle: string;
  mediaType: MediaType;
  posterPath: string | null;
  watchedDate: string;
  rating: number | null;
  reviewText: string | null;
  rewatch: boolean;
  createdAt: string;
  updatedAt: string;
}
