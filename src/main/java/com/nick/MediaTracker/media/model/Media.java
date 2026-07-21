package com.nick.MediaTracker.media.model;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

import com.nick.MediaTracker.user.model.User;

@Entity
public class Media {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String title;
    private Double rating;
    @Enumerated(EnumType.STRING)
    private MediaType mediaType; 
    private Boolean completed;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @ManyToOne  
    private User user;  

    private String posterPath;
    @Column(columnDefinition = "TEXT")
    private String overview;
    private LocalDate releaseDate;
    private String genres;

    private String externalId;
    @Enumerated(EnumType.STRING)
    private ExternalSource externalSource;

    @PrePersist
    public void prePersist() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Media(){
    }

    public Media(Long id, String title, Double rating, MediaType mediaType, Boolean completed, String posterPath, String overview, LocalDate releaseDate, String genres){
        this.id = id;
        this.title = title;
        this.rating = rating;
        this.mediaType = mediaType;
        this.completed = completed;
        this.posterPath = posterPath;
        this.overview = overview;
        this.releaseDate = releaseDate;
        this.genres = genres;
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
    public User getUser() {  
        return user;  
    }  
    
    public void setUser(User user) {  
        this.user = user;  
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
