package com.nick.MediaTracker.media.entry.mapper;

import org.springframework.stereotype.Component;

import com.nick.MediaTracker.media.entry.dto.MediaWatchEntryRequestDto;
import com.nick.MediaTracker.media.entry.dto.MediaWatchEntryResponseDto;
import com.nick.MediaTracker.media.entry.model.MediaWatchEntry;
import com.nick.MediaTracker.media.model.Media;

@Component
public class MediaWatchEntryMapper {

    public MediaWatchEntry toEntity(MediaWatchEntryRequestDto dto) {
        MediaWatchEntry entry = new MediaWatchEntry();

        entry.setWatchedDate(dto.getWatchedDate());
        entry.setRating(dto.getRating());
        entry.setReviewText(dto.getReviewText());
        entry.setRewatch(dto.getRewatch());

        return entry;
    }

    public MediaWatchEntryResponseDto toResponseDto(
            MediaWatchEntry entry) {

        MediaWatchEntryResponseDto dto = new MediaWatchEntryResponseDto();

        dto.setId(entry.getId());
        dto.setWatchedDate(entry.getWatchedDate());
        dto.setRating(entry.getRating());
        dto.setReviewText(entry.getReviewText());
        dto.setRewatch(entry.getRewatch());
        dto.setCreatedAt(entry.getCreatedAt());
        dto.setUpdatedAt(entry.getUpdatedAt());

        Media media = entry.getMedia();

        dto.setMediaId(media.getId());
        dto.setMediaTitle(media.getTitle());
        dto.setMediaType(media.getMediaType());
        dto.setPosterPath(media.getPosterPath());

        return dto;
    }
}