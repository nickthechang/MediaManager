package com.nick.MediaTracker.media.entry.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.nick.MediaTracker.media.entry.model.MediaWatchEntry;
import com.nick.MediaTracker.media.model.Media;
import com.nick.MediaTracker.user.model.User;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface MediaWatchEntryRepository extends JpaRepository<MediaWatchEntry, Long> {
    List<MediaWatchEntry> findByMediaAndUserOrderByWatchedDateDescCreatedAtDesc(Media media, User user);

    Optional<MediaWatchEntry> findByIdAndMediaAndUser(Long id, Media media, User user);

    long countByUser(User user);

    long countByUserAndWatchedDateGreaterThanEqualAndWatchedDateLessThan(User user, LocalDate startDate, LocalDate endDate);

    @Query("""
        SELECT AVG(entry.rating)
        FROM MediaWatchEntry entry
        WHERE entry.user = :user
        AND entry.rating IS NOT NULL
    """)
    Double findAverageRatingByUser(@Param("user") User user);
}