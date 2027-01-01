package com.nick.MediaTracker.external.mapper;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.stream.Collectors;

import org.springframework.stereotype.Component;

import com.nick.MediaTracker.external.dto.ExternalMediaResultDto;
import com.nick.MediaTracker.external.dto.IgdbGameDto;
import com.nick.MediaTracker.media.model.ExternalSource;
import com.nick.MediaTracker.media.model.MediaType;

@Component
public class IgdbMediaMapper {
    public ExternalMediaResultDto toExternalResult(IgdbGameDto game) {
        ExternalMediaResultDto result = new ExternalMediaResultDto();

        if (game.getId() != null) {
            result.setExternalId(game.getId().toString());
        }

        result.setExternalSource(ExternalSource.IGDB);
        result.setMediaType(MediaType.GAME);
        result.setTitle(game.getName());
        result.setOverview(game.getSummary());

        if (game.getCover() != null) {
            result.setPosterPath(game.getCover().getUrl());
        }

        if (game.getFirstReleaseDate() != null) {
            LocalDate releaseDate = Instant
                    .ofEpochSecond(game.getFirstReleaseDate())
                    .atZone(ZoneOffset.UTC)
                    .toLocalDate();

            result.setReleaseDate(releaseDate);
        }

        if (game.getGenres() != null) {
            String genres = game.getGenres()
                    .stream()
                    .map(genre -> genre.getName())
                    .filter(name -> name != null && !name.isBlank())
                    .collect(Collectors.joining(", "));

            result.setGenres(genres);
        }

        return result;
    }
}
