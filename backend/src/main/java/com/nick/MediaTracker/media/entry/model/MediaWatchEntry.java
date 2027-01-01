package com.nick.MediaTracker.media.entry.model;

import java.time.LocalDate;
import java.time.LocalDateTime;

import com.nick.MediaTracker.media.model.Media;
import com.nick.MediaTracker.user.model.User;

import jakarta.persistence.*;

@Entity
@Table(name = "media_watch_entry")
public class MediaWatchEntry {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Media media;

    @ManyToOne(optional = false)
    private User user;

    private LocalDate watchedDate;
    private Double rating;

    @Column(columnDefinition = "TEXT")
    private String reviewText;

    private Boolean rewatch;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public MediaWatchEntry() {
    }

    @PrePersist
    public void prePersist() {
        LocalDateTime now = LocalDateTime.now();

        this.createdAt = now;
        this.updatedAt = now;

        if (this.watchedDate == null) {
            this.watchedDate = LocalDate.now();
        }

        if (this.rewatch == null) {
            this.rewatch = false;
        }
    }

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
    

    public Long getId() {
        return id;
    }

    public Media getMedia() {
        return media;
    }

    public void setMedia(Media media) {
        this.media = media;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDate getWatchedDate() {
        return watchedDate;
    }

    public void setWatchedDate(LocalDate watchedDate) {
        this.watchedDate = watchedDate;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public String getReviewText() {
        return reviewText;
    }

    public void setReviewText(String reviewText) {
        this.reviewText = reviewText;
    }

    public Boolean getRewatch() {
        return rewatch;
    }

    public void setRewatch(Boolean rewatch) {
        this.rewatch = rewatch;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    
}
