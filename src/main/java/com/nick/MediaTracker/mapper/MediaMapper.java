package com.nick.MediaTracker.mapper;

import org.springframework.stereotype.Component;

import com.nick.MediaTracker.dto.MediaResponseDto;
import com.nick.MediaTracker.model.Media;
import com.nick.MediaTracker.dto.*;

@Component
public class MediaMapper {
    public MediaResponseDto toResponseDto(Media media){
        return new MediaResponseDto(
            media.getId(),
            media.getTitle(),
            media.getRating(),
            media.getMediaType(),
            media.getCreatedAt(),
            media.getUpdatedAt()
        );
    }

    public Media toEntity(MediaRequestDto dto){
        Media media = new Media();
        media.setTitle(dto.getTitle());
        media.setRating(dto.getRating());
        media.setMediaType(dto.getMediaType());
        return media;
    }


}
