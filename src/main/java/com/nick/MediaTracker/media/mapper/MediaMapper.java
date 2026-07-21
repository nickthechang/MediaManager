package com.nick.MediaTracker.media.mapper;

import java.time.LocalDateTime;

import org.springframework.stereotype.Component;
import com.nick.MediaTracker.media.model.*;
import com.nick.MediaTracker.common.dto.*;
import com.nick.MediaTracker.media.dto.MediaRequestDto;
import com.nick.MediaTracker.media.dto.MediaResponseDto;
import com.nick.MediaTracker.media.model.Media;

@Component
public class MediaMapper {
    public MediaResponseDto toResponseDto(Media media){
        return new MediaResponseDto(
            media.getId(),
            media.getTitle(),
            media.getRating(),
            media.getMediaType(),
            media.getCompleted(),
            media.getPosterPath(),
            media.getOverview(),
            media.getReleaseDate(),
            media.getGenres(),
            media.getExternalId(),
            media.getExternalSource(),
            media.getCreatedAt(),
            media.getUpdatedAt()

        );
    }

    public Media toEntity(MediaRequestDto dto){
        Media media = new Media();
        media.setTitle(dto.getTitle());
        media.setRating(dto.getRating());
        media.setMediaType(dto.getMediaType());
        media.setCompleted(dto.getCompleted());

        media.setPosterPath(dto.getPosterPath());
        media.setOverview(dto.getOverview());
        media.setReleaseDate(dto.getReleaseDate());
        media.setGenres(dto.getGenres());
        media.setExternalId(dto.getExternalId());
        media.setExternalSource(dto.getExternalSource());

        return media;
    }

}
