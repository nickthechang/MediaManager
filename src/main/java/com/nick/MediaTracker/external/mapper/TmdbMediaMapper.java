package com.nick.MediaTracker.external.mapper;
import org.springframework.stereotype.Component;

import com.nick.MediaTracker.external.dto.ExternalMediaResultDto;
import com.nick.MediaTracker.external.dto.TmdbMovieDto;
import com.nick.MediaTracker.media.model.ExternalSource;
import com.nick.MediaTracker.media.model.MediaType;

import java.util.stream.Collectors;

import com.nick.MediaTracker.external.dto.TmdbMovieDetailsDto;
import com.nick.MediaTracker.external.dto.TmdbShowDto;
import com.nick.MediaTracker.external.dto.TmdbShowDetailsDto;

@Component
public class TmdbMediaMapper {
    public ExternalMediaResultDto toExternalResult(TmdbMovieDto movie){
        ExternalMediaResultDto result = new ExternalMediaResultDto();

        if (movie.getId() != null){
            result.setExternalId(movie.getId().toString());
        }

        result.setExternalSource(ExternalSource.TMDB);
        result.setMediaType(MediaType.FILM);
        result.setTitle(movie.getTitle());
        result.setOverview(movie.getOverview());
        result.setPosterPath(movie.getPosterPath());
        result.setReleaseDate(movie.getReleaseDate());
        result.setExternalRating(movie.getVoteAverage());
        result.setExternalRatingCount(movie.getVoteCount());

        return result;
    }

    public ExternalMediaResultDto toExternalResult(TmdbMovieDetailsDto movie) {
        ExternalMediaResultDto result = new ExternalMediaResultDto();

        if (movie.getId() != null) {
            result.setExternalId(movie.getId().toString());
        }

        result.setExternalSource(ExternalSource.TMDB);
        result.setMediaType(MediaType.FILM);
        result.setTitle(movie.getTitle());
        result.setOverview(movie.getOverview());
        result.setPosterPath(movie.getPosterPath());
        result.setReleaseDate(movie.getReleaseDate());

        if (movie.getGenres() != null) {
            String genres = movie.getGenres()
                    .stream()
                    .map(genre -> genre.getName())
                    .filter(name -> name != null && !name.isBlank())
                    .collect(Collectors.joining(", "));

            result.setGenres(genres);
        }

        return result;
    }

    public ExternalMediaResultDto toExternalResult(TmdbShowDto show) {
        ExternalMediaResultDto result = new ExternalMediaResultDto();

        if (show.getId() != null) {
            result.setExternalId(show.getId().toString());
        }

        result.setExternalSource(ExternalSource.TMDB);
        result.setMediaType(MediaType.SHOW);
        result.setTitle(show.getName());
        result.setOverview(show.getOverview());
        result.setPosterPath(show.getPosterPath());
        result.setReleaseDate(show.getFirstAirDate());

        return result;
    }

    public ExternalMediaResultDto toExternalResult(TmdbShowDetailsDto show) {
        ExternalMediaResultDto result = new ExternalMediaResultDto();

        if (show.getId() != null) {
            result.setExternalId(show.getId().toString());
        }

        result.setExternalSource(ExternalSource.TMDB);
        result.setMediaType(MediaType.SHOW);
        result.setTitle(show.getName());
        result.setOverview(show.getOverview());
        result.setPosterPath(show.getPosterPath());
        result.setReleaseDate(show.getFirstAirDate());

        if (show.getGenres() != null) {
            String genres = show.getGenres()
                    .stream()
                    .map(genre -> genre.getName())
                    .filter(name -> name != null && !name.isBlank())
                    .collect(Collectors.joining(", "));

            result.setGenres(genres);
        }

        return result;
    }
}
