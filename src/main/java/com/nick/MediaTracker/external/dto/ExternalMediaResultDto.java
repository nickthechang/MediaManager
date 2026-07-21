package com.nick.MediaTracker.external.dto;
import java.time.LocalDate;
import com.nick.MediaTracker.media.model.ExternalSource;
import com.nick.MediaTracker.media.model.MediaType;

public class ExternalMediaResultDto {
    private String title;
    private MediaType mediaType; 
    private String posterPath;
    private String overview;
    private LocalDate releaseDate;
    private String genres;
    
    private String externalId;
    private ExternalSource externalSource;
    private Double externalRating;
    private Integer externalRatingCount;

    public ExternalMediaResultDto(){

    }

    public String getTitle(){
        return title;
    }
    public void setTitle(String title){
        this.title=title;
    }

    public MediaType getMediaType(){
        return mediaType;
    }
    public void setMediaType(MediaType mediaType){
        this.mediaType=mediaType;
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

    public Double getExternalRating() {
        return externalRating;
    }

    public void setExternalRating(Double externalRating) {
        this.externalRating = externalRating;
    }

    public Integer getExternalRatingCount() {
        return externalRatingCount;
    }

    public void setExternalRatingCount(Integer externalRatingCount) {
        this.externalRatingCount = externalRatingCount;
    }

}
