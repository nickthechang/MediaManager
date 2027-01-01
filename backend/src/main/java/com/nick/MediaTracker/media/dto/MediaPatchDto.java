package com.nick.MediaTracker.media.dto;

import java.time.LocalDate;

import com.nick.MediaTracker.media.model.*;

public class MediaPatchDto {
    private String title;  
    private Boolean completed;  
    private Double rating;
    private MediaType mediaType;  

    private String posterPath;
    private String overview;
    private LocalDate releaseDate;
    private String genres;
    private String externalId;
    private ExternalSource externalSource;

    public MediaPatchDto(){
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