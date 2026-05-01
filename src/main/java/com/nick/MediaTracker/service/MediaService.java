package com.nick.MediaTracker.service;

import org.springframework.stereotype.Service;

import com.nick.MediaTracker.repository.*;
import com.nick.MediaTracker.model.*;
import com.nick.MediaTracker.mapper.*;
import com.nick.MediaTracker.dto.*;
import java.util.List;


@Service
public class MediaService {
    private final MediaRepository mediaRepository;

    private final MediaMapper mediaMapper;

    public MediaService(MediaRepository mediaRepository, MediaMapper mediaMapper){
        this.mediaRepository = mediaRepository;
        this.mediaMapper = mediaMapper;
    }

    public MediaResponseDto createMedia(MediaRequestDto dto){
        Media savedMedia = mediaRepository.save(mediaMapper.toEntity(dto));
        return mediaMapper.toResponseDto(savedMedia);
    }

    public List<Media> getAllMedia(){
        return mediaRepository.findAll();
    }

    public Media getMediaById(Long id){
        Media media = mediaRepository.findById(id)
            .orElseThrow(()->{
                return null;
            });
        return media;
    }

    public Media updateMediaById(Long id, Media media){
        Media existingMedia = mediaRepository.findById(id)
            .orElseThrow(()->{
                return null;
            });
        existingMedia.setTitle(media.getTitle());
        existingMedia.setRating(media.getRating());
        existingMedia.setMediaType(media.getMediaType());
        Media savedMedia = mediaRepository.save(existingMedia);
        return savedMedia;
    }

    public void deleteMediaById(Long id) {
        Media media = mediaRepository.findById(id)
            .orElseThrow(()->{
                return null;
            });
        mediaRepository.delete(media);
    }
}

