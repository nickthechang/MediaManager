package com.nick.MediaTracker.auth.dto.response;

import java.time.LocalDateTime;
import com.nick.MediaTracker.auth.model.*;

public class UserProfileResponseDto {
    private Long id;
    private String username;  
    private String email;  
    private String profileImageUrl;
    private LocalDateTime createdAt;

    public UserProfileResponseDto() {  
    }  
    
    public UserProfileResponseDto(Long id, String username, String email, String profileImageUrl, LocalDateTime createdAt) {  
        this.id = id; 
        this.username = username;  
        this.email = email;
        this.profileImageUrl = profileImageUrl;
        this.createdAt = createdAt;
    }  

    public Long getId() {  
        return id;  
    }  
    
    public void setId(Long id) {  
        this.id = id;  
    }  

    
    public String getUsername() {  
        return username;  
    }  
    
    public void setUsername(String username) {  
        this.username = username;  
    }  
    
    public String getEmail() {  
        return email;  
    }  
    
    public void setEmail(String email) {  
        this.email = email;  
    }  

    public String getProfileImageUrl() {  
        return profileImageUrl;  
    }  
    
    public void setProfileImageUrl(String profileImageUrl) {  
        this.profileImageUrl = profileImageUrl;  
    } 
    
    public LocalDateTime getCreatedAt(){
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt){
        this.createdAt = createdAt;
    }
}
