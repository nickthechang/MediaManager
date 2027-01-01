package com.nick.MediaTracker.media.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.scheduling.config.Task;
import java.util.Optional;

import com.nick.MediaTracker.auth.model.*;
import com.nick.MediaTracker.media.model.Media;
import com.nick.MediaTracker.media.model.MediaType;
import com.nick.MediaTracker.user.model.User;
import com.nick.MediaTracker.media.model.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

public interface MediaRepository extends JpaRepository<Media, Long>, JpaSpecificationExecutor<Media> {
    List<Media> findByTitleContainingIgnoreCaseAndUser(String title, User user);

    List<Media> findByMediaTypeAndUser(MediaType mediaType, User user);

    List<Media> findByCompletedAndUser(boolean completed, User user);

    Page<Media> findByUser(User user, Pageable pageable);  

    List<Media> findByUser(User user);
  
    Optional<Media> findByIdAndUser(Long id, User user);   
    
    long countByUser(User user);
    
}
