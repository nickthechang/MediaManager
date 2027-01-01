package com.nick.MediaTracker.media.controller;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;



import com.nick.MediaTracker.media.service.*;
import com.nick.MediaTracker.common.dto.*;
import com.nick.MediaTracker.media.dto.MediaPatchDto;
import com.nick.MediaTracker.media.dto.MediaRequestDto;
import com.nick.MediaTracker.media.dto.MediaResponseDto;
import com.nick.MediaTracker.media.model.MediaType;
import com.nick.MediaTracker.media.service.MediaService;
import com.nick.MediaTracker.media.model.*;
import java.util.List;


@RestController
@RequestMapping("/media")
public class MediaController {
    private final MediaService mediaService;

    public MediaController(MediaService mediaService){
        this.mediaService = mediaService;
    }

    @PostMapping
    public ApiResponse<MediaResponseDto> createMedia(@Valid @RequestBody MediaRequestDto dto){
        return ApiResponse.success("Media created", mediaService.createMedia(dto));
    }

    @GetMapping
    public ApiResponse<PaginatedResponseDto<MediaResponseDto>> getAllMedia(@RequestParam(defaultValue = "0") int page,  @RequestParam(defaultValue = "10") int size){
        return ApiResponse.success(mediaService.getMediaPaginated(page,size));
    }

    @GetMapping("/{id}")
    public ApiResponse<MediaResponseDto> getMediaById(@PathVariable Long id){
        return ApiResponse.success(mediaService.getMediaById(id));
    }

    @PutMapping("/{id}")
    public ApiResponse<MediaResponseDto> updateMediaById(@PathVariable Long id, @Valid @RequestBody MediaRequestDto dto){
        return ApiResponse.success(mediaService.updateMediaById(id, dto));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> deleteMedia(@PathVariable Long id){
        mediaService.deleteMediaById(id);
        return ApiResponse.success("Media deleted", null);
    }

    @GetMapping("/search")
    public ApiResponse<List<MediaResponseDto>> searchMediaByTitleAndUser(@RequestParam String title){
        return ApiResponse.success(mediaService.searchMediaBytitle(title));
    }

    @GetMapping("/type")
    public ApiResponse<List<MediaResponseDto>> getByMediaTypeAndUser(@RequestParam MediaType mediaType){
        return ApiResponse.success(mediaService.getByMediatype(mediaType));
    }

    @GetMapping("/completed")
    public ApiResponse<List<MediaResponseDto>> getCompletedMediaAndUser(@RequestParam boolean completed){
        return ApiResponse.success(mediaService.getCompletedMedia(completed));
    }

    @GetMapping("/advanced")  
    public ApiResponse<PaginatedResponseDto<MediaResponseDto>> getMediaAdvanced(  
        @RequestParam(defaultValue = "0") int page,  
        @RequestParam(defaultValue = "10") int size,  
        @RequestParam(required = false) String title,  
        @RequestParam(required = false) MediaType mediaType,  
        @RequestParam(required = false) Double rating, 
        @RequestParam(required = false) Boolean completed,  
        @RequestParam(defaultValue = "title") String sortBy,  
        @RequestParam(defaultValue = "asc") String direction  
        ) {  
            return ApiResponse.success(  
            mediaService.getMediaAdvanced(page, size, title, mediaType, rating, completed, sortBy, direction)  
        );  
    }  

    @PatchMapping("/{id}")  
        public ApiResponse<MediaResponseDto> patchMedia(  
        @PathVariable Long id,  
        @RequestBody MediaPatchDto patchDto) {  
        return ApiResponse.success("Media patched", mediaService.patchMedia(id, patchDto));  
    }  
}