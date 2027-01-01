import { ExternalSource, MediaType } from './media.model';

export interface ExternalMediaResult {
  title: string;
  mediaType: MediaType;
  posterPath: string | null;
  overview: string | null;
  releaseDate: string | null;
  genres: string | null;
  externalId: string;
  externalSource: ExternalSource;
}
