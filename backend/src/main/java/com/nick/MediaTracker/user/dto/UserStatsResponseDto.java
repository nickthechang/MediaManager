package com.nick.MediaTracker.user.dto;

public class UserStatsResponseDto {
    private long totalMedia;
    private long totalWatchEntries;
    private long watchedThisYear;
    private Double averageRating;
    
    public UserStatsResponseDto(long totalMedia, long totalWatchEntries, long watchedThisYear, Double averageRating){
        this.totalMedia = totalMedia;
        this.totalWatchEntries = totalWatchEntries;
        this.watchedThisYear = watchedThisYear;
        this.averageRating = averageRating;
    }
    public long getTotalMedia() {
        return totalMedia;
    }

    public long getTotalWatchEntries() {
        return totalWatchEntries;
    }

    public long getWatchedThisYear() {
        return watchedThisYear;
    }

    public Double getAverageRating() {
        return averageRating;
    }
}
