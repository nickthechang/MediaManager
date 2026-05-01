package com.nick.MediaTracker.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import com.nick.MediaTracker.model.*;

public class MediaRequestDto {
    @NotBlank(message = "Title is required")
    private String title;
    private double rating;
    @NotNull(message = "MediaType is required")
    private MediaType mediaType; 

    public MediaRequestDto(){
    }

    public MediaRequestDto(String title, double rating, MediaType mediaType){
        this.title = title;
        this.rating = rating;
        this.mediaType = mediaType;
    }

    public String getTitle(){
        return title;
    }
    public void setTitle(String title){
        this.title=title;
    }

    public double getRating(){
        return rating;
    }
    public void setRating(double rating){
        this.rating=rating;
    }

    public MediaType getMediaType(){
        return mediaType;
    }
    public void setMediaType(MediaType mediaType){
        this.mediaType=mediaType;
    }
}
