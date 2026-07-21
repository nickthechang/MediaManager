package com.nick.MediaTracker.media.specification;  
  
import com.nick.MediaTracker.media.model.*;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.scheduling.config.Task;
import com.nick.MediaTracker.auth.model.*;
import com.nick.MediaTracker.media.model.Media;
import com.nick.MediaTracker.media.model.MediaType;
import com.nick.MediaTracker.user.model.User;
  
public class MediaSpecification {  

    public static Specification<Media> belongsToUser(User user) {  
        return (root, query, cb) ->  
        cb.equal(root.get("user"), user);  
    }  
  
    public static Specification<Media> hasTitle(String title) {  
        return (root, query, cb) ->  
            title == null || title.isBlank()  
                ? null  
                : cb.like(cb.lower(root.get("title")), "%" + title.toLowerCase() + "%");  
    }  

    public static Specification<Media> hasRating(Double rating) {  
        return (root, query, cb) ->  
            rating == null  
                ? null  
                : cb.equal(root.get("rating"), rating);  
    } 
    
    public static Specification<Media> hasMediaType(MediaType mediaType) {  
        return (root, query, cb) ->  
            mediaType == null  
                ? null  
                : cb.equal(root.get("mediaType"), mediaType);  
    }  
    
    public static Specification<Media> isCompleted(Boolean completed) {  
        return (root, query, cb) ->  
            completed == null  
                ? null  
                : cb.equal(root.get("completed"), completed);  
    }  
}  
