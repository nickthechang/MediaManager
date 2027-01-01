package com.nick.MediaTracker.media.service;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.scheduling.config.Task;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.data.domain.Page;  
import org.springframework.data.domain.Sort;


import com.nick.MediaTracker.media.repository.*;
import com.nick.MediaTracker.media.model.*;
import com.nick.MediaTracker.media.mapper.*;
import com.nick.MediaTracker.media.dto.MediaPatchDto;
import com.nick.MediaTracker.media.dto.MediaRequestDto;
import com.nick.MediaTracker.media.dto.MediaResponseDto;
import com.nick.MediaTracker.media.exception.MediaNotFoundException;
import com.nick.MediaTracker.media.mapper.MediaMapper;
import com.nick.MediaTracker.media.model.Media;
import com.nick.MediaTracker.media.model.MediaType;
import com.nick.MediaTracker.media.repository.MediaRepository;
import com.nick.MediaTracker.media.specification.MediaSpecification;
import com.nick.MediaTracker.user.model.User;
import com.nick.MediaTracker.user.repository.UserRepository;
import com.nick.MediaTracker.common.dto.*;
import com.nick.MediaTracker.media.exception.*;
import com.nick.MediaTracker.media.specification.*;
import com.nick.MediaTracker.auth.model.*;

import java.util.List;


@Service
public class MediaService {
    private final MediaRepository mediaRepository;

    private final MediaMapper mediaMapper;

    private final UserRepository userRepository;  

    public MediaService(MediaRepository mediaRepository, MediaMapper mediaMapper, UserRepository userRepository){
        this.mediaRepository = mediaRepository;
        this.mediaMapper = mediaMapper;
        this.userRepository = userRepository;
    }



    private User getLoggedInUser() {  
        String username = SecurityContextHolder.getContext()  
            .getAuthentication()  
            .getName();  
        
        return userRepository.findByUsername(username)  
            .orElseThrow(() -> new RuntimeException("User not found"));  
    }  

    public MediaResponseDto createMedia(MediaRequestDto dto){
        String username = SecurityContextHolder.getContext()  
            .getAuthentication()  
            .getName();  
        User user = userRepository.findByUsername(username)  
            .orElseThrow(() -> new RuntimeException("User not found"));  
            
        Media media = mediaMapper.toEntity(dto);  
        media.setUser(user);  
        Media savedMedia = mediaRepository.save(media);
        return mediaMapper.toResponseDto(savedMedia);
    }
    
    public List<MediaResponseDto> getAllMedia() {  
        User user = getLoggedInUser();  
        
        return mediaRepository.findByUser(user)  
            .stream()  
            .map(mediaMapper::toResponseDto)  
            .toList();  
    }  
    
    public MediaResponseDto getMediaById(Long id) {  
        User user = getLoggedInUser();  
        
        Media media = mediaRepository.findByIdAndUser(id, user)  
            .orElseThrow(() -> new MediaNotFoundException("Media not found"));  
        
        return mediaMapper.toResponseDto(media);  
    }  

    public MediaResponseDto updateMediaById(Long id, MediaRequestDto dto){
        User user = getLoggedInUser();
        
        Media existingMedia = mediaRepository.findByIdAndUser(id, user)
            .orElseThrow(()->{
                return new MediaNotFoundException("Media not found");
            });
        existingMedia.setTitle(dto.getTitle());
        existingMedia.setRating(dto.getRating());
        existingMedia.setMediaType(dto.getMediaType());
        existingMedia.setCompleted(dto.getCompleted());
        existingMedia.setPosterPath(dto.getPosterPath());
        existingMedia.setOverview(dto.getOverview());
        existingMedia.setReleaseDate(dto.getReleaseDate());
        existingMedia.setGenres(dto.getGenres());
        existingMedia.setExternalId(dto.getExternalId());
        existingMedia.setExternalSource(dto.getExternalSource());
        Media savedMedia = mediaRepository.save(existingMedia);
        return mediaMapper.toResponseDto(savedMedia);
    }

    public void deleteMediaById(Long id) {
        User user = getLoggedInUser();

        Media media = mediaRepository.findByIdAndUser(id, user)
            .orElseThrow(()->{
                return new MediaNotFoundException("Media not found");
            });
        mediaRepository.delete(media);
    }

    public MediaResponseDto patchMedia(Long id, MediaPatchDto patchDto) {  
        User user = getLoggedInUser();
        Media existingMedia = mediaRepository.findByIdAndUser(id, user)  
            .orElseThrow(() -> new MediaNotFoundException("Media not found"));  
        
        if (patchDto.getTitle() != null) {  
            existingMedia.setTitle(patchDto.getTitle());  
        }  
        
        if (patchDto.getCompleted() != null) {  
            existingMedia.setCompleted(patchDto.getCompleted());  
        }  
        
        if (patchDto.getMediaType() != null) {  
            existingMedia.setMediaType(patchDto.getMediaType());  
        }  
        
        if (patchDto.getRating() != null) {  
            existingMedia.setRating(patchDto.getRating());  
        }  

        if (patchDto.getPosterPath() != null) {
            existingMedia.setPosterPath(patchDto.getPosterPath());
        }

        if (patchDto.getOverview() != null) {
            existingMedia.setOverview(patchDto.getOverview());
        }

        if (patchDto.getReleaseDate() != null) {
            existingMedia.setReleaseDate(patchDto.getReleaseDate());
        }

        if (patchDto.getGenres() != null) {
            existingMedia.setGenres(patchDto.getGenres());
        }

        if (patchDto.getExternalId() != null) {
            existingMedia.setExternalId(patchDto.getExternalId());
        }

        if (patchDto.getExternalSource() != null) {
            existingMedia.setExternalSource(patchDto.getExternalSource());
        }
        
        Media savedMedia = mediaRepository.save(existingMedia);  
        
        return mediaMapper.toResponseDto(savedMedia);  
    }  

    public List<MediaResponseDto> searchMediaBytitle(String title){
        User user = getLoggedInUser();
        return mediaRepository.findByTitleContainingIgnoreCaseAndUser(title, user)
            .stream()
            .map(mediaMapper::toResponseDto)
            .toList();
    }

    public List<MediaResponseDto> getByMediatype(MediaType mediaType){
        User user = getLoggedInUser();
        return mediaRepository.findByMediaTypeAndUser(mediaType, user)
            .stream()
            .map(mediaMapper::toResponseDto)
            .toList();
    }

    public List<MediaResponseDto> getCompletedMedia(boolean completed){
        User user = getLoggedInUser();
        return mediaRepository.findByCompletedAndUser(completed, user)
            .stream()
            .map(mediaMapper::toResponseDto)
            .toList();
    }

    public PaginatedResponseDto<MediaResponseDto> getMediaPaginated(int page, int size){
        User user = getLoggedInUser();
        Pageable pageable = PageRequest.of(page, size);  
        Page<Media> mediaPage = mediaRepository.findByUser(user, pageable);  
        
        List<MediaResponseDto> data = mediaPage  
            .getContent()  
            .stream()  
            .map(mediaMapper::toResponseDto)  
            .toList();  
        
        return new PaginatedResponseDto<>(  
            data,  
            mediaPage.getNumber(),  
            mediaPage.getSize(),  
            mediaPage.getTotalElements(),  
            mediaPage.getTotalPages()  
        );  
    }

    public PaginatedResponseDto<MediaResponseDto> getMediaAdvanced(  
        int page,  
        int size,  
        String title,  
        MediaType mediaType, 
        Double rating, 
        Boolean completed,  
        String sortBy,  
        String direction
    ) {  

        User user = getLoggedInUser(); 

        Sort sort = direction.equalsIgnoreCase("desc")  
            ? Sort.by(sortBy).descending()  
            : Sort.by(sortBy).ascending();  
        
        Pageable pageable = PageRequest.of(page, size, sort);  
        
        Specification<Media> spec = Specification  
            .where(MediaSpecification.belongsToUser(user))
            .and(MediaSpecification.hasTitle(title))
            .and(MediaSpecification.hasRating(rating))  
            .and(MediaSpecification.hasMediaType(mediaType))  
            .and(MediaSpecification.isCompleted(completed));  
        
        Page<Media> mediaPage = mediaRepository.findAll(spec, pageable);  
        
        List<MediaResponseDto> data = mediaPage.getContent()  
            .stream()  
            .map(mediaMapper::toResponseDto)  
            .toList();  
        
        return new PaginatedResponseDto<>(  
            data,  
            mediaPage.getNumber(),  
            mediaPage.getSize(),  
            mediaPage.getTotalElements(),  
            mediaPage.getTotalPages()  
        );  
    }  

    

 
}

