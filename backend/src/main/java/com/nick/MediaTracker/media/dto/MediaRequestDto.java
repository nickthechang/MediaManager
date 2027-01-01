package com.nick.MediaTracker.media.dto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

import com.nick.MediaTracker.media.model.*;

public class MediaRequestDto {
    @NotBlank(message = "Title is required")
    private String title;
    private Double rating;
    @NotNull(message = "MediaType is required")
    private MediaType mediaType; 
    private Boolean completed;

    private String posterPath;
    private String overview;
    private LocalDate releaseDate;
    private String genres;
    private String externalId;
    private ExternalSource externalSource;

    public MediaRequestDto(){
    }

    public MediaRequestDto(String title, Double rating, MediaType mediaType, Boolean completed, String posterPath, String overview, LocalDate releaseDate, String genres, String externalId, ExternalSource externalSource){
        this.title = title;
        this.rating = rating;
        this.mediaType = mediaType;
        this.completed = completed;
        this.posterPath = posterPath;
        this.overview = overview;
        this.releaseDate = releaseDate;
        this.genres = genres;
        this.externalId = externalId;
        this.externalSource = externalSource;
    }

    
    public String getTitle(){
        return title;
    }
    public void setTitle(String title){
        this.title=title;
    }

    public Double getRating(){
        return rating;
    }
    public void setRating(Double rating){
        this.rating=rating;
    }

    public MediaType getMediaType(){
        return mediaType;
    }
    public void setMediaType(MediaType mediaType){
        this.mediaType=mediaType;
    }

    public Boolean getCompleted(){
        return completed;
    }
    public void setCompleted(Boolean completed){
        this.completed=completed;
    }

    public String getPosterPath(){
        return posterPath;
    }

    public void setPosterPath(String posterPath){
        this.posterPath = posterPath;
    }

    public String getOverview() {
        return overview;
    }

    public void setOverview(String overview) {
        this.overview = overview;
    }

    public LocalDate getReleaseDate() {
        return releaseDate;
    }

    public void setReleaseDate(LocalDate releaseDate) {
        this.releaseDate = releaseDate;
    }

    public String getGenres() {
        return genres;
    }

    public void setGenres(String genres) {
        this.genres = genres;
    }

    public String getExternalId() {
        return externalId;
    }

    public void setExternalId(String externalId) {
        this.externalId = externalId;
    }

    public ExternalSource getExternalSource() {
        return externalSource;
    }

    public void setExternalSource(ExternalSource externalSource) {
        this.externalSource = externalSource;
    }
}
