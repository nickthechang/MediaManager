import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse } from '../../../shared/models/api-response.model';
import { PaginatedResponse } from '../../../shared/models/paginated-response.model';
import { ExternalMediaResult } from '../models/external-media.model';
import { Media, MediaRequest, MediaType } from '../models/media.model';
import { TmdbMovieSearchResponse, TmdbShowSearchResponse } from '../models/tmdb-movie.model';
import { WatchEntry, WatchEntryRequest } from '../models/watch-entry.model';

@Injectable({
  providedIn: 'root'
})
export class MediaService {
  private http = inject(HttpClient);
  private apiUrl = '';

  getMediaAdvanced(
    page: number,
    size: number,
    title: string,
    mediaType: MediaType | '',
    completed: boolean | '',
    sortBy: string,
    direction: 'asc' | 'desc'
  ): Observable<ApiResponse<PaginatedResponse<Media>>> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy)
      .set('direction', direction);

    if (title.trim()) {
      params = params.set('title', title.trim());
    }

    if (mediaType) {
      params = params.set('mediaType', mediaType);
    }

    if (completed !== '') {
      params = params.set('completed', completed);
    }

    return this.http.get<ApiResponse<PaginatedResponse<Media>>>(`${this.apiUrl}/media/advanced`, { params });
  }

  createMedia(request: MediaRequest): Observable<ApiResponse<Media>> {
    return this.http.post<ApiResponse<Media>>(`${this.apiUrl}/media`, request);
  }

  getMediaById(id: number): Observable<ApiResponse<Media>> {
    return this.http.get<ApiResponse<Media>>(`${this.apiUrl}/media/${id}`);
  }

  updateMedia(id: number, request: MediaRequest): Observable<ApiResponse<Media>> {
    return this.http.put<ApiResponse<Media>>(`${this.apiUrl}/media/${id}`, request);
  }

  patchMedia(id: number, request: Partial<MediaRequest>): Observable<ApiResponse<Media>> {
    return this.http.patch<ApiResponse<Media>>(`${this.apiUrl}/media/${id}`, request);
  }

  deleteMedia(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/media/${id}`);
  }

  getWatchEntries(mediaId: number): Observable<ApiResponse<WatchEntry[]>> {
    return this.http.get<ApiResponse<WatchEntry[]>>(`${this.apiUrl}/media/${mediaId}/entries`);
  }

  createWatchEntry(mediaId: number, request: WatchEntryRequest): Observable<ApiResponse<WatchEntry>> {
    return this.http.post<ApiResponse<WatchEntry>>(`${this.apiUrl}/media/${mediaId}/entries`, request);
  }

  updateWatchEntry(mediaId: number, entryId: number, request: WatchEntryRequest): Observable<ApiResponse<WatchEntry>> {
    return this.http.put<ApiResponse<WatchEntry>>(`${this.apiUrl}/media/${mediaId}/entries/${entryId}`, request);
  }

  deleteWatchEntry(mediaId: number, entryId: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/media/${mediaId}/entries/${entryId}`);
  }

  searchExternalMovies(query: string, page = 1, size = 100): Observable<ExternalMediaResult[]> {
    const params = new HttpParams()
      .set('query', query)
      .set('page', page)
      .set('size', size);
    return this.http.get<ExternalMediaResult[]>(`${this.apiUrl}/api/external/films/search`, { params });
  }

  discoverExternalMovies(
    page: number,
    size = 100,
    sortBy: 'popularity' | 'score' | 'releaseDate' = 'popularity',
    direction: 'asc' | 'desc' = 'desc',
    minRating = 0,
    minVotes = 0
  ): Observable<TmdbMovieSearchResponse> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy)
      .set('direction', direction)
      .set('minRating', minRating)
      .set('minVotes', minVotes);
    return this.http.get<TmdbMovieSearchResponse>(`${this.apiUrl}/api/external/films/discover`, { params });
  }

  searchExternalShows(query: string, page = 1, size = 100): Observable<ExternalMediaResult[]> {
    const params = new HttpParams()
      .set('query', query)
      .set('page', page)
      .set('size', size);
    return this.http.get<ExternalMediaResult[]>(`${this.apiUrl}/api/external/shows/search`, { params });
  }

  discoverExternalShows(
    page: number,
    size = 100,
    sortBy: 'popularity' | 'score' | 'releaseDate' = 'popularity',
    direction: 'asc' | 'desc' = 'desc',
    minRating = 0,
    minVotes = 0
  ): Observable<TmdbShowSearchResponse> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy)
      .set('direction', direction)
      .set('minRating', minRating)
      .set('minVotes', minVotes);
    return this.http.get<TmdbShowSearchResponse>(`${this.apiUrl}/api/external/shows/discover`, { params });
  }

  getExternalFilmDetails(tmdbId: string | number): Observable<ExternalMediaResult> {
    return this.http.get<ExternalMediaResult>(`${this.apiUrl}/api/external/films/${tmdbId}`);
  }

  getExternalShowDetails(tmdbId: string | number): Observable<ExternalMediaResult> {
    return this.http.get<ExternalMediaResult>(`${this.apiUrl}/api/external/shows/${tmdbId}`);
  }

  searchExternalGames(query: string, page = 1, size = 100): Observable<ExternalMediaResult[]> {
    const params = new HttpParams()
      .set('query', query)
      .set('page', page)
      .set('size', size);
    return this.http.get<ExternalMediaResult[]>(`${this.apiUrl}/api/external/games/search`, { params });
  }

  getExternalGameDetails(igdbId: string | number): Observable<ExternalMediaResult> {
    return this.http.get<ExternalMediaResult>(`${this.apiUrl}/api/external/games/${igdbId}`);
  }
}
