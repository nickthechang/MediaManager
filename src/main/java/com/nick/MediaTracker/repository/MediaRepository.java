package com.nick.MediaTracker.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import com.nick.MediaTracker.model.*;

public interface MediaRepository extends JpaRepository<Media, Long> {
    List<Media> findByTitleContainingIgnoreCase(String title);
    
}
