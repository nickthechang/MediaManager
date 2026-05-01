package com.nick.MediaTracker.controller;

import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;


import com.nick.MediaTracker.service.*;
import com.nick.MediaTracker.model.*;
import java.util.List;


@RestController
@RequestMapping("/media")
public class MediaController {
    private final MediaService mediaService;
    public MediaController(MediaService mediaService){
        this.mediaService = mediaService;
    }

    @PostMapping
    public Media createMedia(@Valid @RequestBody Media media){
        return mediaService.createMedia(media);
    }

    @GetMapping
    public List<Media> getAllMedia(){
        return mediaService.getAllMedia();
    }

    @GetMapping("/{id}")
    public Media getMediaById(@PathVariable Long id){
        return mediaService.getMediaById(id);
    }

    @PutMapping("/{id}")
    public Media updateMedia(@PathVariable Long id, @Valid @RequestBody Media media){
        return mediaService.updateMediaById(id, media);
    }

    @DeleteMapping("/{id}")
    public void deleteMedia(@PathVariable Long id){
        mediaService.deleteMediaById(id);
    }


}
