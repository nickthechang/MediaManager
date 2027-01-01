export type MediaType = 'FILM' | 'SHOW' | 'GAME' | 'BOOK' | 'COMIC' | 'ALBUM';
export type ExternalSource = 'TMDB' | 'IGDB';

export interface Media {
  id: number;
  title: string;
  rating: number | null;
  mediaType: MediaType;
  completed: boolean;
  posterPath: string | null;
  overview: string | null;
  releaseDate: string | null;
  genres: string | null;
  externalId: string | null;
  externalSource: ExternalSource | null;
  createdAt: string;
  updatedAt: string;
}

export interface MediaRequest {
  title: string;
  rating: number | null;
  mediaType: MediaType;
  completed: boolean;
  posterPath?: string | null;
  overview?: string | null;
  releaseDate?: string | null;
  genres?: string | null;
  externalId?: string | null;
  externalSource?: ExternalSource | null;
}
