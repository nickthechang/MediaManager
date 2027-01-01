package com.nick.MediaTracker.media.entry.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.nick.MediaTracker.common.dto.ApiResponse;
import com.nick.MediaTracker.media.entry.dto.MediaWatchEntryRequestDto;
import com.nick.MediaTracker.media.entry.dto.MediaWatchEntryResponseDto;
import com.nick.MediaTracker.media.entry.service.MediaWatchEntryService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/media/{mediaId}/entries")
public class MediaWatchEntryController {

    private final MediaWatchEntryService entryService;

    public MediaWatchEntryController(
            MediaWatchEntryService entryService) {
        this.entryService = entryService;
    }

    @GetMapping
    public ApiResponse<List<MediaWatchEntryResponseDto>> getEntries(@PathVariable Long mediaId) {

        return ApiResponse.success(
                entryService.getEntries(mediaId)
        );
    }

    @PostMapping
    public ApiResponse<MediaWatchEntryResponseDto> createEntry(@PathVariable Long mediaId, @Valid @RequestBody MediaWatchEntryRequestDto request) {

        return ApiResponse.success(
                "Watch entry created",
                entryService.createEntry(mediaId, request)
        );
    }

    @PutMapping("/{entryId}")
    public ApiResponse<MediaWatchEntryResponseDto> updateEntry(@PathVariable Long mediaId, @PathVariable Long entryId, @Valid @RequestBody MediaWatchEntryRequestDto request) {

        return ApiResponse.success(
                "Watch entry updated",
                entryService.updateEntry(mediaId, entryId, request)
        );
    }

    @DeleteMapping("/{entryId}")
    public ApiResponse<Void> deleteEntry(@PathVariable Long mediaId, @PathVariable Long entryId) {

        entryService.deleteEntry(mediaId, entryId);

        return ApiResponse.success(
                "Watch entry deleted",
                null
        );
    }
}