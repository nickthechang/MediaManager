package com.nick.MediaTracker.media.entry.service;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.nick.MediaTracker.media.entry.mapper.MediaWatchEntryMapper;
import com.nick.MediaTracker.media.entry.repository.MediaWatchEntryRepository;
import com.nick.MediaTracker.media.exception.MediaNotFoundException;
import com.nick.MediaTracker.media.model.Media;
import com.nick.MediaTracker.media.repository.MediaRepository;
import com.nick.MediaTracker.user.model.User;
import com.nick.MediaTracker.user.repository.UserRepository;
import com.nick.MediaTracker.media.entry.dto.MediaWatchEntryRequestDto;
import com.nick.MediaTracker.media.entry.dto.MediaWatchEntryResponseDto;
import com.nick.MediaTracker.media.entry.exception.MediaWatchEntryNotFoundException;
import com.nick.MediaTracker.media.entry.model.MediaWatchEntry;
import java.util.List;

@Service
public class MediaWatchEntryService {

    private final MediaWatchEntryRepository entryRepository;
    private final MediaRepository mediaRepository;
    private final UserRepository userRepository;
    private final MediaWatchEntryMapper entryMapper;

    public MediaWatchEntryService(
            MediaWatchEntryRepository entryRepository,
            MediaRepository mediaRepository,
            UserRepository userRepository,
            MediaWatchEntryMapper entryMapper) {

        this.entryRepository = entryRepository;
        this.mediaRepository = mediaRepository;
        this.userRepository = userRepository;
        this.entryMapper = entryMapper;
    }

    private User getLoggedInUser() {
        String username = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new IllegalStateException("Logged-in user not found"));
    }

    private Media getOwnedMedia(Long mediaId, User user) {
        return mediaRepository.findByIdAndUser(mediaId, user)
                .orElseThrow(() ->
                        new MediaNotFoundException("Media not found"));
    }

    public MediaWatchEntryResponseDto createEntry(Long mediaId, MediaWatchEntryRequestDto request) {

        User user = getLoggedInUser();
        Media media = getOwnedMedia(mediaId, user);

        MediaWatchEntry entry = entryMapper.toEntity(request);

        entry.setMedia(media);
        entry.setUser(user);

        MediaWatchEntry savedEntry = entryRepository.save(entry);

        return entryMapper.toResponseDto(savedEntry);
    }

    public List<MediaWatchEntryResponseDto> getEntries(Long mediaId) {
        User user = getLoggedInUser();
        Media media = getOwnedMedia(mediaId, user);

        return entryRepository
                .findByMediaAndUserOrderByWatchedDateDescCreatedAtDesc(
                        media,
                        user
                )
                .stream()
                .map(entryMapper::toResponseDto)
                .toList();
    }

    private MediaWatchEntry getOwnedEntry(Long entryId, Media media, User user) {

        return entryRepository
                .findByIdAndMediaAndUser(entryId, media, user)
                .orElseThrow(() ->
                        new MediaWatchEntryNotFoundException("Watch entry not found"));
    }

    public MediaWatchEntryResponseDto updateEntry(Long mediaId, Long entryId, MediaWatchEntryRequestDto request) {

        User user = getLoggedInUser();
        Media media = getOwnedMedia(mediaId, user);
        MediaWatchEntry entry =
                getOwnedEntry(entryId, media, user);

        entry.setWatchedDate(request.getWatchedDate());
        entry.setRating(request.getRating());
        entry.setReviewText(request.getReviewText());
        entry.setRewatch(request.getRewatch());

        MediaWatchEntry savedEntry =
                entryRepository.save(entry);

        return entryMapper.toResponseDto(savedEntry);
    }

    public void deleteEntry(Long mediaId, Long entryId) {
        User user = getLoggedInUser();
        Media media = getOwnedMedia(mediaId, user);
        MediaWatchEntry entry =
                getOwnedEntry(entryId, media, user);

        entryRepository.delete(entry);
    }
}