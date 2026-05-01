package com.nick.MediaTracker.dto;

import com.nick.MediaTracker.model.*;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class MediaResponseDto {
    private Long id;
    private String title;
    private double rating;
    private MediaType mediaType; 

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public MediaResponseDto(){
    }
    public MediaResponseDto(Long id, String title, double rating, MediaType mediaType, LocalDateTime createdAt, LocalDateTime updatedAt ){
        this.id = id;
        this.title = title;
        this.rating = rating;
        this.mediaType = mediaType;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId(){
        return id;
    }
    public void setId(Long id){
        this.id=id;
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
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
