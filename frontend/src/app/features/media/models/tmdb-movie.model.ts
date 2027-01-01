export interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number | null;
  vote_count: number;
  poster_path: string | null;
}

export interface TmdbMovieSearchResponse {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
  total_results: number;
}

export interface TmdbShow {
  id: number;
  name: string;
  overview: string;
  first_air_date: string;
  vote_average: number | null;
  vote_count: number;
  poster_path: string | null;
}

export interface TmdbShowSearchResponse {
  page: number;
  results: TmdbShow[];
  total_pages: number;
  total_results: number;
}
